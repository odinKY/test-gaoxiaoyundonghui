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
  Chip,
  Alert,
  Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Layout from '../../components/Layout';
import api from '../../services/api';

const AnnouncementManagement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    isTop: 0,
    isImportant: 0,
    status: 1,
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const result = await api.get('/announcements');
      if (result.data && Array.isArray(result.data)) {
        setAnnouncements(result.data);
      } else {
        setAnnouncements([]);
      }
    } catch (err) {
      setError('加载公告列表失败');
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

  const handleOpenDialog = (announcement = null) => {
    if (announcement) {
      setEditingAnnouncement(announcement);
      setFormData({
        title: announcement.title || '',
        content: announcement.content || '',
        isTop: announcement.isTop || 0,
        isImportant: announcement.isImportant || 0,
        status: announcement.status ?? 1,
      });
    } else {
      setEditingAnnouncement(null);
      setFormData({
        title: '',
        content: '',
        isTop: 0,
        isImportant: 0,
        status: 1,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingAnnouncement(null);
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    try {
      if (editingAnnouncement) {
        await api.put(`/announcements/${editingAnnouncement.id}`, formData);
        setSuccess('公告更新成功');
      } else {
        await api.post('/announcements', formData);
        setSuccess('公告创建成功');
      }
      
      handleCloseDialog();
      loadAnnouncements();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || '操作失败');
    }
  };

  const handleDelete = async (announcementId) => {
    if (!window.confirm('确定要删除这个公告吗？')) {
      return;
    }

    try {
      await api.delete(`/announcements/${announcementId}`);
      setSuccess('公告删除成功');
      loadAnnouncements();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '删除失败');
    }
  };

  const getIsTopLabel = (isTop) => {
    return isTop === 1 ? '置顶' : '普通';
  };

  const getIsTopColor = (isTop) => {
    return isTop === 1 ? 'error' : 'default';
  };

  const getIsImportantLabel = (isImportant) => {
    return isImportant === 1 ? '重要' : '普通';
  };

  const getIsImportantColor = (isImportant) => {
    return isImportant === 1 ? 'warning' : 'default';
  };

  const getStatusLabel = (status) => {
    return status === 1 ? '发布' : '草稿';
  };

  const getStatusColor = (status) => {
    return status === 1 ? 'success' : 'default';
  };

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" gutterBottom>
            公告管理
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            新增公告
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>标题</TableCell>
                <TableCell>置顶</TableCell>
                <TableCell>重要</TableCell>
                <TableCell>发布时间</TableCell>
                <TableCell>状态</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {announcements
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((announcement) => (
                  <TableRow key={announcement.id}>
                    <TableCell>{announcement.id}</TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                        {announcement.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getIsTopLabel(announcement.isTop)}
                        color={getIsTopColor(announcement.isTop)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={getIsImportantLabel(announcement.isImportant)}
                        color={getIsImportantColor(announcement.isImportant)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{announcement.publishTime?.split('T')[0] || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusLabel(announcement.status)}
                        color={getStatusColor(announcement.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenDialog(announcement)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(announcement.id)}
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
            count={announcements.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="每页条数"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
          />
        </TableContainer>

        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>
            {editingAnnouncement ? '编辑公告' : '新增公告'}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                label="标题"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                fullWidth
                required
              />
              <FormControl fullWidth>
                <InputLabel>置顶</InputLabel>
                <Select
                  value={formData.isTop}
                  label="置顶"
                  onChange={(e) => setFormData({ ...formData, isTop: parseInt(e.target.value) })}
                >
                  <MenuItem value={0}>否</MenuItem>
                  <MenuItem value={1}>是</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>重要</InputLabel>
                <Select
                  value={formData.isImportant}
                  label="重要"
                  onChange={(e) => setFormData({ ...formData, isImportant: parseInt(e.target.value) })}
                >
                  <MenuItem value={0}>否</MenuItem>
                  <MenuItem value={1}>是</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="内容"
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                fullWidth
                required
                multiline
                rows={6}
              />
              <FormControl fullWidth>
                <InputLabel>状态</InputLabel>
                <Select
                  value={formData.status}
                  label="状态"
                  onChange={(e) => setFormData({ ...formData, status: parseInt(e.target.value) })}
                >
                  <MenuItem value={1}>发布</MenuItem>
                  <MenuItem value={0}>草稿</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingAnnouncement ? '更新' : '创建'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default AnnouncementManagement;
