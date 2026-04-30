import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Stack,
  Chip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import GroupsIcon from '@mui/icons-material/Groups';
import Layout from '../../components/Layout';
import api from '../../services/api';
import { extractApiArray, showSuccess } from '../../utils/helpers';

const STAGE_MAP = { 1: '预赛', 2: '决赛' };

const ScoreEntry = () => {
  const [scores, setScores] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [sportsMeets, setSportsMeets] = useState([]);
  const [sportItems, setSportItems] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingScore, setEditingScore] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [filters, setFilters] = useState({
    sportsMeetId: '',
    sportItemId: '',
  });

  const [formData, setFormData] = useState({
    enrollmentId: '',
    scoreValue: '',
    scoreText: '',
    rank: 0,
    stage: 1,
    remark: '',
  });

  const selectedItem = sportItems.find(item => item.id === Number(filters.sportItemId));
  const isGroupEvent = selectedItem?.itemType === 2;

  useEffect(() => {
    loadSportsMeets();
  }, []);

  useEffect(() => {
    loadScores();
    loadEnrollments();
  }, [filters]);

  useEffect(() => {
    if (filters.sportItemId && isGroupEvent) {
      loadTeams(filters.sportItemId);
    }
  }, [filters.sportItemId]);

  useEffect(() => {
    if (selectedItem) {
      const defaultStage = selectedItem.hasPreliminary === 0 ? 2 : 1;
      setFormData(prev => ({ ...prev, stage: defaultStage, enrollmentId: '' }));
    }
  }, [selectedItem?.id]);

  const loadScores = async () => {
    try {
      const params = {};
      if (filters.sportsMeetId) params.sportsMeetId = filters.sportsMeetId;
      if (filters.sportItemId) params.sportItemId = filters.sportItemId;
      const response = await api.get('/scores', { params });
      setScores(extractApiArray(response));
    } catch (err) {
      setError('加载成绩列表失败');
    }
  };

  const loadEnrollments = async () => {
    try {
      const params = {};
      if (filters.sportsMeetId) params.sportsMeetId = filters.sportsMeetId;
      if (filters.sportItemId) params.sportItemId = filters.sportItemId;
      const response = await api.get('/enrollments', { params });
      const approved = extractApiArray(response).filter(e => e.auditStatus === 1);
      setEnrollments(approved);
    } catch (err) {
      // 静默处理错误
    }
  };

  const loadTeams = async (itemId) => {
    try {
      const response = await api.get('/teams', { params: { itemId } });
      setTeams(extractApiArray(response));
    } catch (err) {
      // 静默处理错误
    }
  };

  const loadSportsMeets = async () => {
    try {
      const response = await api.get('/sports-meets');
      setSportsMeets(extractApiArray(response));
    } catch (err) {
      // 静默处理错误
    }
  };

  const loadSportItems = async (meetId) => {
    try {
      if (!meetId) {
        setSportItems([]);
        return;
      }
      const result = await api.get(`/sport-items/meet/${meetId}`);
      setSportItems(result.data && Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      // 静默处理错误
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    if (name === 'sportsMeetId') {
      setFilters({ sportsMeetId: value, sportItemId: '' });
      loadSportItems(value);
    } else {
      setFilters(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const getAvailableEnrollments = (stage) => {
    const enrollmentIdSet = new Set(
      scores
        .filter(s => s.stage === stage)
        .map(s => s.enrollmentId)
    );
    return enrollments.filter(e => !enrollmentIdSet.has(e.id));
  };

  const handleOpenDialog = (score = null) => {
    if (score) {
      setEditingScore(score);
      setFormData({
        enrollmentId: score.enrollmentId || '',
        scoreValue: score.scoreValue || '',
        scoreText: score.scoreText || '',
        rank: score.rank || 0,
        stage: score.stage || 1,
        remark: score.remark || '',
      });
    } else {
      const defaultStage = selectedItem?.hasPreliminary === 0 ? 2 : 1;
      setFormData({ enrollmentId: '', scoreValue: '', scoreText: '', rank: 0, stage: defaultStage, remark: '' });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingScore(null);
  };

  const handleSubmit = async () => {
    setError('');
    try {
      const selectedEnrollment = enrollments.find(e => e.id === formData.enrollmentId);
      if (!selectedEnrollment) {
        setError('未找到对应的报名信息');
        return;
      }
      
      const sportsMeetId = selectedEnrollment.sportsMeetId;
      const sportItemId = selectedEnrollment.sportItemId;
      const submitData = { 
        ...formData, 
        sportsMeetId, 
        sportItemId,
        scoreValue: formData.scoreValue ? parseFloat(formData.scoreValue) : null
      };

      if (editingScore) {
        await api.put(`/scores/${editingScore.id}`, submitData);
        showSuccess(setSuccess, '成绩更新成功');
      } else {
        await api.post('/scores', submitData);
        showSuccess(setSuccess, '成绩录入成功');
      }

      handleCloseDialog();
      loadScores();
    } catch (err) {
      setError(err.response?.data?.message || '操作失败');
    }
  };

  const handleDelete = async (scoreId) => {
    if (!window.confirm('确定要删除这条成绩吗？')) return;
    try {
      await api.delete(`/scores/${scoreId}`);
      showSuccess(setSuccess, '成绩删除成功');
      loadScores();
    } catch (err) {
      setError(err.response?.data?.message || '删除失败');
    }
  };

  const availableEnrollments = getAvailableEnrollments(formData.stage);

  return (
    <Layout>
      <Box>
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h4">
              成绩录入
              {isGroupEvent && (
                <Chip icon={<GroupsIcon />} label="团体赛" color="secondary" size="small" sx={{ ml: 1 }} />
              )}
            </Typography>
            <Button variant="contained" onClick={() => handleOpenDialog()}>录入成绩</Button>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
            <FormControl fullWidth sx={{ maxWidth: 300 }}>
              <InputLabel>选择运动会</InputLabel>
              <Select name="sportsMeetId" value={filters.sportsMeetId} label="选择运动会" onChange={handleFilterChange}>
                <MenuItem value="">全部运动会</MenuItem>
                {sportsMeets.map((meet) => (
                  <MenuItem key={meet.id} value={meet.id}>{meet.meetName}</MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth sx={{ maxWidth: 300 }}>
              <InputLabel>选择项目</InputLabel>
              <Select name="sportItemId" value={filters.sportItemId} label="选择项目" onChange={handleFilterChange}>
                <MenuItem value="">全部项目</MenuItem>
                {sportItems.map((item) => (
                  <MenuItem key={item.id} value={item.id}>
                    {item.itemName}
                    {item.itemType === 2 ? ' (团体)' : ' (个人)'}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>学生/队伍</TableCell>
                <TableCell>项目</TableCell>
                <TableCell>阶段</TableCell>
                <TableCell>成绩</TableCell>
                <TableCell>排名</TableCell>
                <TableCell>备注</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {scores.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((score) => (
                <TableRow key={score.id}>
                  <TableCell>
                    <Box>
                      <Typography variant="body2">{score.studentName || '-'}</Typography>
                      {score.teamName && (
                        <Chip size="small" label={score.teamName} color="primary" variant="outlined" sx={{ mt: 0.5 }} />
                      )}
                    </Box>
                  </TableCell>
                  <TableCell>{score.itemName || '-'}</TableCell>
                  <TableCell>
                    <Chip
                      label={STAGE_MAP[score.stage] || '-'}
                      size="small"
                      color={score.stage === 2 ? 'warning' : 'default'}
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                      {score.scoreText || score.scoreValue}
                    </Typography>
                  </TableCell>
                  <TableCell>{score.rank || '-'}</TableCell>
                  <TableCell>{score.remark || '-'}</TableCell>
                  <TableCell>
                    <IconButton size="small" color="primary" onClick={() => handleOpenDialog(score)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton size="small" color="error" onClick={() => handleDelete(score.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {scores.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center">暂无成绩数据</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={scores.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="每页条数"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
          />
        </TableContainer>

        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>{editingScore ? '编辑成绩' : '录入成绩'}</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <FormControl fullWidth required>
                <InputLabel>阶段</InputLabel>
                <Select
                  value={formData.stage}
                  label="阶段"
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value, enrollmentId: '' })}
                  disabled={!!editingScore}
                >
                  {selectedItem?.hasPreliminary !== 0 && <MenuItem value={1}>预赛</MenuItem>}
                  {selectedItem?.hasFinal !== 0 && <MenuItem value={2}>决赛</MenuItem>}
                </Select>
              </FormControl>

              <FormControl fullWidth required>
                <InputLabel>{isGroupEvent ? '选择队伍/学生' : '选择报名'}</InputLabel>
                <Select
                  value={formData.enrollmentId}
                  label={isGroupEvent ? '选择队伍/学生' : '选择报名'}
                  onChange={(e) => setFormData({ ...formData, enrollmentId: e.target.value })}
                  disabled={!!editingScore}
                >
                  {availableEnrollments.length === 0 ? (
                    <MenuItem value="" disabled>
                      {formData.stage === 2 && selectedItem?.hasPreliminary !== 0
                        ? '无可用报名（需先录入预赛成绩）'
                        : '无可用报名'}
                    </MenuItem>
                  ) : (
                    isGroupEvent
                      ? availableEnrollments.map((enrollment) => (
                          <MenuItem key={enrollment.id} value={enrollment.id}>
                            {enrollment.teamName
                              ? `${enrollment.studentName} (${enrollment.teamName})`
                              : `${enrollment.studentName} - ${enrollment.itemName}`
                            }
                          </MenuItem>
                        ))
                      : availableEnrollments.map((enrollment) => (
                          <MenuItem key={enrollment.id} value={enrollment.id}>
                            {enrollment.studentName} - {enrollment.itemName}
                          </MenuItem>
                        ))
                  )}
                </Select>
              </FormControl>

              <TextField
                label="成绩数值"
                type="number"
                value={formData.scoreValue}
                onChange={(e) => setFormData({ ...formData, scoreValue: e.target.value })}
                fullWidth required
              />
              <TextField
                label="成绩文本"
                value={formData.scoreText}
                onChange={(e) => setFormData({ ...formData, scoreText: e.target.value })}
                fullWidth placeholder="如：11.23秒"
              />
              <TextField
                label="备注"
                value={formData.remark}
                onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                fullWidth multiline rows={2}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              disabled={!editingScore && availableEnrollments.length === 0}
            >
              {editingScore ? '更新' : '录入'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default ScoreEntry;
