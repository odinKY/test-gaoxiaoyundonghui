import { useState, useEffect } from 'react';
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
  Chip,
  Alert,
  Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Layout from '../../components/Layout';
import api from '../../services/api';
import { extractApiArray, showSuccess } from '../../utils/helpers';

const ScoreManagement = () => {
  const [scores, setScores] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [sportsMeets, setSportsMeets] = useState([]);
  const [sportItems, setSportItems] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingScore, setEditingScore] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // 搜索关键词
  const [searchKeyword, setSearchKeyword] = useState('');

  const [formData, setFormData] = useState({
    enrollmentId: '',
    scoreValue: '',
    scoreText: '',
    stage: 1,
    groupNum: 1,
    remark: '',
  });

  useEffect(() => {
    loadScores();
    loadEnrollments();
    loadSportsMeets();
    loadSportItems();
  }, []);

  const loadScores = async () => {
    try {
      const params = {};
      if (searchKeyword) params.keyword = searchKeyword;

      const response = await api.get('/scores', { params });
      const data = extractApiArray(response);
      setScores(data);
    } catch (err) {
      setError('加载成绩列表失败');
    }
  };

  const loadEnrollments = async () => {
    try {
      const response = await api.get('/enrollments');
      const approved = extractApiArray(response).filter(e => e.auditStatus === 1);
      setEnrollments(approved);
    } catch (err) {
      console.error('加载报名列表失败', err);
    }
  };

  const loadSportsMeets = async () => {
    try {
      const response = await api.get('/sports-meets');
      setSportsMeets(extractApiArray(response));
    } catch (err) {
      console.error('加载运动会列表失败', err);
    }
  };

  const loadSportItems = async () => {
    try {
      const response = await api.get('/sport-items');
      setSportItems(extractApiArray(response));
    } catch (err) {
    // 静默处理加载项目列表失败
    }
  };

  const handleSearchChange = (e) => {
    setSearchKeyword(e.target.value);
  };

  const handleSearch = () => {
    loadScores();
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (score = null) => {
    if (score) {
      setEditingScore(score);
      setFormData({
        enrollmentId: score.enrollmentId || '',
        scoreValue: score.scoreValue || '',
        scoreText: score.scoreText || '',
        stage: score.stage || 1,
        groupNum: score.groupNum || 1,
        remark: score.remark || '',
      });
    } else {
      setEditingScore(null);
      setFormData({
        enrollmentId: '',
        scoreValue: '',
        scoreText: '',
        stage: 1,
        groupNum: 1,
        remark: '',
      });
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
      const submitData = {
        ...formData,
        scoreValue: formData.scoreValue ? parseFloat(formData.scoreValue) : null,
        enrollmentId: formData.enrollmentId ? parseInt(formData.enrollmentId) : null,
        stage: parseInt(formData.stage),
        groupNum: parseInt(formData.groupNum),
      };

      const selectedEnrollment = enrollments.find(e => e.id === parseInt(formData.enrollmentId));
      if (selectedEnrollment) {
        submitData.itemId = selectedEnrollment.itemId;
        submitData.sportsMeetId = selectedEnrollment.sportsMeetId;
      }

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
    if (!window.confirm('确定要删除这个成绩吗？')) {
      return;
    }

    try {
      await api.delete(`/scores/${scoreId}`);
      showSuccess(setSuccess, '成绩删除成功');
      loadScores();
    } catch (err) {
      setError(err.response?.data?.message || err.message || '删除失败');
    }
  };

  const getRankColor = (rank) => {
    if (rank === 1) return 'error';
    if (rank === 2) return 'warning';
    if (rank === 3) return 'info';
    return 'default';
  };

  return (
    <Layout>
      <Box>
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h4" gutterBottom>
              成绩管理
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
            >
              录入成绩
            </Button>
          </Box>
          
          {/* 搜索控件 */}
          <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
            <TextField
              fullWidth
              label="搜索学生、项目、运动会"
              value={searchKeyword}
              onChange={handleSearchChange}
              sx={{ maxWidth: 600 }}
            />
            <Button
              variant="contained"
              onClick={handleSearch}
              sx={{ alignSelf: 'flex-end' }}
            >
              搜索
            </Button>
          </Box>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>学生</TableCell>
                <TableCell>项目</TableCell>
                <TableCell>阶段</TableCell>
                <TableCell>成绩</TableCell>
                <TableCell>个人排名</TableCell>
                <TableCell>团队排名</TableCell>
                <TableCell>备注</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {scores
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((score) => (
                  <TableRow key={score.id}>
                    <TableCell>{score.id}</TableCell>
                    <TableCell>{score.studentName || '-'}</TableCell>
                    <TableCell>{score.itemName || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={{ 1: '预赛', 2: '决赛' }[score.stage] || '-'}
                        size="small"
                        color={score.stage === 2 ? 'warning' : 'default'}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {score.scoreValue || score.scoreText || '-'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {score.rank && (
                        <Chip
                          label={`第${score.rank}名`}
                          color={getRankColor(score.rank)}
                          size="small"
                        />
                      ) || '-'}
                    </TableCell>
                    <TableCell>
                      {score.teamRank ? (
                        <Chip
                          label={`第${score.teamRank}名`}
                          color="secondary"
                          size="small"
                          variant="outlined"
                        />
                      ) : '-'}
                    </TableCell>
                    <TableCell>{score.remark || '-'}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenDialog(score)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(score.id)}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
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
          <DialogTitle>
            {editingScore ? '编辑成绩' : '录入成绩'}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <FormControl fullWidth required>
                <InputLabel>选择报名</InputLabel>
                <Select
                  value={formData.enrollmentId}
                  label="选择报名"
                  onChange={(e) => setFormData({ ...formData, enrollmentId: e.target.value })}
                  disabled={!!editingScore}
                >
                  {enrollments.map((enrollment) => (
                    <MenuItem key={enrollment.id} value={enrollment.id}>
                      {enrollment.studentName} - {enrollment.itemName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                label="成绩数值"
                type="number"
                value={formData.scoreValue}
                onChange={(e) => setFormData({ ...formData, scoreValue: e.target.value })}
                fullWidth
                required
              />
              <TextField
                label="成绩文本（如：12.5秒）"
                value={formData.scoreText}
                onChange={(e) => setFormData({ ...formData, scoreText: e.target.value })}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>阶段</InputLabel>
                <Select
                  value={formData.stage}
                  label="阶段"
                  onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                >
                  <MenuItem value={1}>预赛</MenuItem>
                  <MenuItem value={2}>决赛</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="组别"
                type="number"
                value={formData.groupNum}
                onChange={(e) => setFormData({ ...formData, groupNum: parseInt(e.target.value) || 1 })}
                fullWidth
              />
              <TextField
                label="备注"
                value={formData.remark}
                onChange={(e) => setFormData({ ...formData, remark: e.target.value })}
                fullWidth
                multiline
                rows={3}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingScore ? '更新' : '录入'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default ScoreManagement;
