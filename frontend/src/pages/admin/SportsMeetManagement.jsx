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
  Chip,
  Alert,
  Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Layout from '../../components/Layout';
import api from '../../services/api';

const SportsMeetManagement = () => {
  const [meets, setMeets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingMeet, setEditingMeet] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    meetName: '',
    meetNumber: '',
    startDate: '',
    endDate: '',
    location: '',
    description: '',
    status: 0,
    isCurrent: 0,
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
    loadMeets();
  }, []);

  const loadMeets = async () => {
    setLoading(true);
    try {
      const result = await api.get('/sports-meets');
      // api 拦截器已经返回了 response.data
      // 后端返回的是 Result 对象 { code, message, data }
      // data 才是运动会列表数组
      if (result.data && Array.isArray(result.data)) {
        setMeets(result.data);
      } else {
        setMeets([]);
      }
    } catch (err) {
      setError('加载运动会列表失败');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (meet = null) => {
    if (meet) {
      setEditingMeet(meet);
      setFormData({
        meetName: meet.meetName || '',
        meetNumber: meet.meetNumber || '',
        startDate: meet.startDate?.split('T')[0] || '',
        endDate: meet.endDate?.split('T')[0] || '',
        location: meet.location || '',
        description: meet.description || '',
        status: meet.status || 0,
        isCurrent: meet.isCurrent || 0,
      });
    } else {
      setEditingMeet(null);
      setFormData({
        meetName: '',
        meetNumber: '',
        startDate: '',
        endDate: '',
        location: '',
        description: '',
        status: 0,
        isCurrent: 0,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingMeet(null);
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    // 验证：开始日期不能晚于结束日期
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      if (start > end) {
        setError('开始日期不能晚于结束日期');
        return;
      }
    }

    try {
      const data = {
        ...formData,
        startDate: formData.startDate + 'T00:00:00',
        endDate: formData.endDate + 'T23:59:59',
      };

      if (editingMeet) {
        await api.put(`/sports-meets/${editingMeet.id}`, data);
        setSuccess('运动会更新成功');
      } else {
        await api.post('/sports-meets', data);
        setSuccess('运动会创建成功');
      }
      
      handleCloseDialog();
      loadMeets();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || '操作失败');
    }
  };

  const handleDelete = async (meetId) => {
    if (!window.confirm('确定要删除这个运动会吗？')) {
      return;
    }

    try {
      await api.delete(`/sports-meets/${meetId}`);
      setSuccess('运动会删除成功');
      loadMeets();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '删除失败');
    }
  };

  const getStatusLabel = (status) => {
    const labels = { 1: '未开始', 2: '进行中', 3: '已结束' };
    return labels[status] || '未知';
  };

  const getStatusColor = (status) => {
    const colors = { 1: 'default', 2: 'primary', 3: 'success' };
    return colors[status] || 'default';
  };

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" gutterBottom>
            运动会管理
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            新增运动会
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>运动会名称</TableCell>
                <TableCell>届数</TableCell>
                <TableCell>开始日期</TableCell>
                <TableCell>结束日期</TableCell>
                <TableCell>地点</TableCell>
                <TableCell>状态</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {meets
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((meet) => (
                  <TableRow key={meet.id}>
                    <TableCell>{meet.id}</TableCell>
                    <TableCell>{meet.meetName}</TableCell>
                    <TableCell>{meet.meetNumber || '-'}</TableCell>
                    <TableCell>{meet.startDate?.split('T')[0]}</TableCell>
                    <TableCell>{meet.endDate?.split('T')[0]}</TableCell>
                    <TableCell>{meet.location || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusLabel(meet.status)}
                        color={getStatusColor(meet.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenDialog(meet)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(meet.id)}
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
            count={meets.length}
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
            {editingMeet ? '编辑运动会' : '新增运动会'}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                label="运动会名称"
                value={formData.meetName}
                onChange={(e) => setFormData({ ...formData, meetName: e.target.value })}
                fullWidth
                required
              />
              <TextField
                label="届数（如：第1届）"
                value={formData.meetNumber}
                onChange={(e) => setFormData({ ...formData, meetNumber: e.target.value })}
                fullWidth
              />
              <TextField
                label="开始日期"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="结束日期"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                fullWidth
                required
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="地点"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                fullWidth
              />
              <TextField
                label="描述"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                fullWidth
                multiline
                rows={3}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingMeet ? '更新' : '创建'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default SportsMeetManagement;
