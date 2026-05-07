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
  Alert,
  Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Layout from '../../components/Layout';
import api from '../../services/api';

const DepartmentManagement = () => {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingDept, setEditingDept] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    deptCode: '',
    deptName: '',
    description: '',
  });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      setLoading(true);
      const result = await api.get('/departments');
      if (result.data && Array.isArray(result.data)) {
        setDepartments(result.data);
      } else {
        setDepartments([]);
      }
    } catch (err) {
      setError('加载院系列表失败');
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

  const handleOpenDialog = (dept = null) => {
    if (dept) {
      setEditingDept(dept);
      setFormData({
        deptCode: dept.deptCode || '',
        deptName: dept.deptName || '',
        description: dept.description || '',
      });
    } else {
      setEditingDept(null);
      setFormData({
        deptCode: '',
        deptName: '',
        description: '',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingDept(null);
    setError('');
  };

  const handleSubmit = async () => {
    setError('');
    if (!formData.deptCode.trim() || !formData.deptName.trim()) {
      setError('院系代码和名称不能为空');
      return;
    }
    try {
      if (editingDept) {
        await api.put(`/departments/${editingDept.id}`, formData);
        setSuccess('院系更新成功');
      } else {
        await api.post('/departments', formData);
        setSuccess('院系创建成功');
      }
      handleCloseDialog();
      loadDepartments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err?.message || '操作失败');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('确定要删除该院系吗？')) return;
    try {
      await api.delete(`/departments/${id}`);
      setSuccess('院系删除成功');
      loadDepartments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err?.message || '删除失败');
    }
  };

  return (
    <Layout>
      <Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
          <Typography variant="h5">院系管理</Typography>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => handleOpenDialog()}>
            添加院系
          </Button>
        </Stack>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>院系代码</TableCell>
                <TableCell>院系名称</TableCell>
                <TableCell>描述</TableCell>
                <TableCell>创建时间</TableCell>
                <TableCell align="center">操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {departments.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((dept) => (
                <TableRow key={dept.id} hover>
                  <TableCell>{dept.id}</TableCell>
                  <TableCell>{dept.deptCode}</TableCell>
                  <TableCell>{dept.deptName}</TableCell>
                  <TableCell>{dept.description || '-'}</TableCell>
                  <TableCell>{dept.createTime ? new Date(dept.createTime).toLocaleDateString() : '-'}</TableCell>
                  <TableCell align="center">
                    <IconButton color="primary" onClick={() => handleOpenDialog(dept)}>
                      <EditIcon />
                    </IconButton>
                    <IconButton color="error" onClick={() => handleDelete(dept.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
              {departments.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} align="center">暂无院系数据</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={departments.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="每页显示"
        />

        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>{editingDept ? '编辑院系' : '添加院系'}</DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 1 }}>
              <TextField
                label="院系代码"
                value={formData.deptCode}
                onChange={(e) => setFormData({ ...formData, deptCode: e.target.value })}
                fullWidth
                disabled={!!editingDept}
                required
              />
              <TextField
                label="院系名称"
                value={formData.deptName}
                onChange={(e) => setFormData({ ...formData, deptName: e.target.value })}
                fullWidth
                required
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
              {editingDept ? '更新' : '创建'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default DepartmentManagement;
