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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  Stack,
  TextField,
} from '@mui/material';
import GroupsIcon from '@mui/icons-material/Groups';
import Layout from '../../components/Layout';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const StudentEnrollment = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [sportItems, setSportItems] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [openTeamDialog, setOpenTeamDialog] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { user } = useAuth();

  const [sportsMeets, setSportsMeets] = useState([]);
  const [formData, setFormData] = useState({
    meetId: '',
    itemId: '',
    teamId: '',
  });
  const [newTeamName, setNewTeamName] = useState('');

  const selectedItem = sportItems.find(item => item.id === Number(formData.itemId));
  const isGroupEvent = selectedItem?.itemType === 2;

  useEffect(() => {
    if (user) loadEnrollments();
    loadSportsMeets();
  }, [user]);

  useEffect(() => {
    if (formData.meetId) {
      loadSportItems();
    } else {
      setSportItems([]);
      setFormData(prev => ({ ...prev, itemId: '', teamId: '' }));
    }
  }, [formData.meetId]);

  useEffect(() => {
    if (formData.itemId && isGroupEvent) {
      loadTeams(formData.itemId);
    } else {
      setTeams([]);
      setFormData(prev => ({ ...prev, teamId: '' }));
    }
  }, [formData.itemId]);

  const loadEnrollments = async () => {
    setLoading(true);
    try {
      const result = await api.get(`/enrollments/my?studentId=${user?.userId}`);
      setEnrollments(result.data && Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError('加载报名列表失败');
    } finally {
      setLoading(false);
    }
  };

  const loadSportsMeets = async () => {
    try {
      const result = await api.get('/sports-meets');
      setSportsMeets(result.data && Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      console.error('加载运动会列表失败', err);
    }
  };

  const loadSportItems = async () => {
    try {
      const result = await api.get(`/sport-items/meet/${formData.meetId}`);
      setSportItems(result.data && Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      console.error('加载项目列表失败', err);
    }
  };

  const loadTeams = async (itemId) => {
    try {
      const result = await api.get('/teams', { params: { itemId } });
      setTeams(result.data && Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      console.error('加载队伍列表失败', err);
    }
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = () => {
    setFormData({ meetId: '', itemId: '', teamId: '' });
    setOpenDialog(true);
  };

  const handleCloseDialog = () => setOpenDialog(false);

  const handleCreateTeam = async () => {
    if (!newTeamName.trim()) {
      setError('请输入队伍名称');
      return;
    }
    try {
      await api.post('/teams', {
        teamName: newTeamName.trim(),
        itemId: formData.itemId,
        deptId: null,
      });
      setSuccess('队伍创建成功');
      setNewTeamName('');
      setOpenTeamDialog(false);
      loadTeams(formData.itemId);
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || '创建队伍失败');
    }
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');
    try {
      await api.post('/enrollments', {
        studentId: user?.userId,
        itemId: formData.itemId,
        teamId: isGroupEvent ? formData.teamId || null : null,
      });
      setSuccess('报名成功');
      handleCloseDialog();
      loadEnrollments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '报名失败');
    }
  };

  const handleCancel = async (enrollmentId) => {
    if (!window.confirm('确定要取消这个报名吗？')) return;
    try {
      await api.delete(`/enrollments/${enrollmentId}`);
      setSuccess('报名已取消');
      loadEnrollments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '取消失败');
    }
  };

  const getStatusLabel = (status) => ({ 0: '待审核', 1: '已通过', 2: '已拒绝' }[status] || '未知');
  const getStatusColor = (status) => ({ 0: 'warning', 1: 'success', 2: 'error' }[status] || 'default');

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" gutterBottom>报名管理</Typography>
          <Button variant="contained" onClick={handleOpenDialog}>新增报名</Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>运动会</TableCell>
                <TableCell>项目</TableCell>
                <TableCell>队伍</TableCell>
                <TableCell>报名时间</TableCell>
                <TableCell>状态</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {enrollments.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((enrollment) => (
                <TableRow key={enrollment.id}>
                  <TableCell>{enrollment.id}</TableCell>
                  <TableCell>{enrollment.sportsMeetName || '-'}</TableCell>
                  <TableCell>
                    {enrollment.itemName || '-'}
                    {enrollment.itemType === 2 && (
                      <Chip icon={<GroupsIcon />} label="团体" size="small" color="secondary" sx={{ ml: 1 }} />
                    )}
                  </TableCell>
                  <TableCell>
                    {enrollment.teamName ? (
                      <Chip label={enrollment.teamName} size="small" color="primary" variant="outlined" />
                    ) : '-'}
                  </TableCell>
                  <TableCell>{enrollment.enrollmentTime?.split('T')[0]}</TableCell>
                  <TableCell>
                    <Chip label={getStatusLabel(enrollment.auditStatus)} color={getStatusColor(enrollment.auditStatus)} size="small" />
                  </TableCell>
                  <TableCell>
                    <Button size="small" color="error" onClick={() => handleCancel(enrollment.id)}>
                      {enrollment.auditStatus === 0 ? '取消报名' : enrollment.auditStatus === 1 ? '取消报名' : '删除'}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={enrollments.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="每页条数"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
          />
        </TableContainer>

        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>新增报名</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <FormControl fullWidth required>
                <InputLabel>选择运动会</InputLabel>
                <Select value={formData.meetId} label="选择运动会" onChange={(e) => setFormData({ ...formData, meetId: e.target.value, itemId: '', teamId: '' })}>
                  {sportsMeets.map((meet) => (
                    <MenuItem key={meet.id} value={meet.id}>{meet.meetName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel>选择项目</InputLabel>
                <Select value={formData.itemId} label="选择项目" onChange={(e) => setFormData({ ...formData, itemId: e.target.value, teamId: '' })} disabled={!formData.meetId}>
                  {sportItems.map((item) => (
                    <MenuItem key={item.id} value={item.id}>
                      {item.itemName}
                      {item.itemType === 2 ? ' (团体)' : ' (个人)'}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {isGroupEvent && (
                <>
                  <FormControl fullWidth required>
                    <InputLabel>选择队伍</InputLabel>
                    <Select value={formData.teamId} label="选择队伍" onChange={(e) => setFormData({ ...formData, teamId: e.target.value })}>
                      {teams.map((team) => (
                        <MenuItem key={team.id} value={team.id}>
                          {team.teamName} ({team.memberCount || 0}人)
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <Button variant="outlined" size="small" onClick={() => setOpenTeamDialog(true)} startIcon={<GroupsIcon />}>
                    创建新队伍
                  </Button>
                </>
              )}
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button onClick={handleSubmit} variant="contained" disabled={isGroupEvent && !formData.teamId}>报名</Button>
          </DialogActions>
        </Dialog>

        <Dialog open={openTeamDialog} onClose={() => setOpenTeamDialog(false)} maxWidth="xs" fullWidth>
          <DialogTitle>创建新队伍</DialogTitle>
          <DialogContent>
            <TextField
              label="队伍名称"
              value={newTeamName}
              onChange={(e) => setNewTeamName(e.target.value)}
              fullWidth sx={{ mt: 2 }}
              placeholder="请输入队伍名称"
              autoFocus
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenTeamDialog(false)}>取消</Button>
            <Button onClick={handleCreateTeam} variant="contained">创建</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default StudentEnrollment;
