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
  Alert,
  Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Layout from '../../components/Layout';
import api from '../../services/api';

const TeamManagement = () => {
  const [teams, setTeams] = useState([]);
  const [sportItems, setSportItems] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [sportsMeets, setSportsMeets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [filterMeetId, setFilterMeetId] = useState('');
  const [filterItemId, setFilterItemId] = useState('');

  const [formData, setFormData] = useState({
    teamName: '',
    itemId: '',
    deptId: '',
  });

  useEffect(() => {
    loadSportsMeets();
    loadDepartments();
  }, []);

  useEffect(() => {
    if (filterMeetId) {
      loadSportItems(filterMeetId);
    } else {
      setSportItems([]);
    }
    setFilterItemId('');
    setTeams([]);
  }, [filterMeetId]);

  useEffect(() => {
    if (filterItemId) {
      loadTeams();
    } else {
      setTeams([]);
    }
  }, [filterItemId]);

  const loadSportsMeets = async () => {
    try {
      const result = await api.get('/sports-meets');
      setSportsMeets(result.data || []);
    } catch (err) {
      setError('加载运动会列表失败');
    }
  };

  const loadSportItems = async (meetId) => {
    try {
      const result = await api.get(`/sport-items/meet/${meetId}`);
      setSportItems(result.data || []);
    } catch (err) {
      setError('加载项目列表失败');
    }
  };

  const loadDepartments = async () => {
    try {
      const result = await api.get('/departments');
      setDepartments(result.data || []);
    } catch (err) {
      setError('加载院系列表失败');
    }
  };

  const loadTeams = async () => {
    if (!filterItemId) return;
    try {
      setLoading(true);
      const result = await api.get('/teams', { params: { itemId: filterItemId } });
      setTeams(result.data || []);
    } catch (err) {
      setError('加载队伍列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (team = null) => {
    if (team) {
      setEditingTeam(team);
      setFormData({
        teamName: team.teamName || '',
        itemId: team.itemId || filterItemId || '',
        deptId: team.deptId || '',
      });
    } else {
      setEditingTeam(null);
      setFormData({
        teamName: '',
        itemId: filterItemId || '',
        deptId: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingTeam(null);
    setError('');
  };

  const handleSubmit = async () => {
    setError('');
    if (!formData.teamName.trim() || !formData.itemId) {
      setError('队伍名称和所属项目不能为空');
      return;
    }
    try {
      if (editingTeam) {
        await api.put(`/teams/${editingTeam.id}`, formData);
        setSuccess('队伍更新成功');
      } else {
        await api.post('/teams', formData);
        setSuccess('队伍创建成功');
      }
      handleCloseDialog();
      loadTeams();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err?.message || '操作失败');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('确定要删除该队伍吗？')) return;
    try {
      await api.delete(`/teams/${id}`);
      setSuccess('队伍删除成功');
      loadTeams();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err?.message || '删除失败');
    }
  };

  const filteredTeams = teams;

  return (
    <Layout>
      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5">队伍管理</Typography>
        </Stack>

        {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>{success}</Alert>}

        <Stack direction="row" spacing={2} mb={2}>
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>选择运动会</InputLabel>
            <Select value={filterMeetId} label="选择运动会" onChange={(e) => setFilterMeetId(e.target.value)}>
              <MenuItem value=""><em>全部</em></MenuItem>
              {sportsMeets.map((meet) => (
                <MenuItem key={meet.id} value={meet.id}>{meet.meetName}</MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 200 }}>
            <InputLabel>选择项目</InputLabel>
            <Select value={filterItemId} label="选择项目" onChange={(e) => setFilterItemId(e.target.value)} disabled={!filterMeetId}>
              <MenuItem value=""><em>请选择</em></MenuItem>
              {sportItems.map((item) => (
                <MenuItem key={item.id} value={item.id}>{item.itemName}</MenuItem>
              ))}
            </Select>
          </FormControl>
          {filterItemId && (
            <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenDialog()}>
              添加队伍
            </Button>
          )}
        </Stack>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>队伍名称</TableCell>
                <TableCell>所属项目</TableCell>
                <TableCell>所属院系</TableCell>
                <TableCell>成员数</TableCell>
                <TableCell align="center">操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTeams.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((team) => (
                <TableRow key={team.id} hover>
                  <TableCell>{team.id}</TableCell>
                  <TableCell>{team.teamName}</TableCell>
                  <TableCell>{team.itemName || '-'}</TableCell>
                  <TableCell>{team.deptName || '-'}</TableCell>
                  <TableCell>{team.memberCount || 0}</TableCell>
                  <TableCell align="center">
                    <IconButton color="primary" onClick={() => handleOpenDialog(team)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(team.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {filteredTeams.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    {filterItemId ? '暂无队伍数据' : '请先选择运动会和项目'}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={filteredTeams.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="每页显示"
        />

        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>{editingTeam ? '编辑队伍' : '添加队伍'}</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="队伍名称"
                value={formData.teamName}
                onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                fullWidth
                required
              />
              <FormControl fullWidth>
                <InputLabel>所属项目</InputLabel>
                <Select
                  value={formData.itemId}
                  label="所属项目"
                  onChange={(e) => setFormData({ ...formData, itemId: e.target.value })}
                  disabled={!!editingTeam}
                >
                  {sportItems.map((item) => (
                    <MenuItem key={item.id} value={item.id}>{item.itemName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>所属院系</InputLabel>
                <Select
                  value={formData.deptId}
                  label="所属院系"
                  onChange={(e) => setFormData({ ...formData, deptId: e.target.value })}
                >
                  <MenuItem value=""><em>无</em></MenuItem>
                  {departments.map((dept) => (
                    <MenuItem key={dept.id} value={dept.id}>{dept.deptName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingTeam ? '更新' : '创建'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default TeamManagement;
