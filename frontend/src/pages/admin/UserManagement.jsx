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

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    realName: '',
    email: '',
    phone: '',
    gender: 1,
    roleId: 1,
    deptId: '',
    status: 1,
  });

  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    loadUsers();
    loadDepartments();
  }, []);

  const loadUsers = async () => {
    try {
      const result = await api.get('/users');
      if (result.data && Array.isArray(result.data)) {
        setUsers(result.data);
      } else {
        setUsers([]);
      }
    } catch (err) {
      setError('加载用户列表失败');
    }
  };

  const loadDepartments = async () => {
    try {
      const result = await api.get('/departments');
      setDepartments(result.data || []);
    } catch (err) {
      // 静默处理
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        username: user.username || '',
        password: '',
        realName: user.realName || '',
        email: user.email || '',
        phone: user.phone || '',
        gender: user.gender || 1,
        roleId: user.roleId || 1,
        deptId: user.deptId || '',
        status: user.status || 1,
      });
    } else {
      setEditingUser(null);
      setFormData({
        username: '',
        password: '',
        realName: '',
        email: '',
        phone: '',
        gender: 1,
        roleId: 1,
        deptId: '',
        status: 1,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingUser(null);
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    // 验证邮箱格式
    if (formData.email && formData.email.trim() !== '') {
      // 更严格的邮箱验证：要求域名部分至少有2级（如 .com, .cn）
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(formData.email)) {
        setError('邮箱格式不正确（例如：user@example.com）');
        return;
      }
    }

    // 验证手机号格式
    if (formData.phone && formData.phone.trim() !== '') {
      const phoneRegex = /^1[3-9]\d{9}$/;
      if (!phoneRegex.test(formData.phone)) {
        setError('手机号格式不正确（应为 11 位手机号）');
        return;
      }
    }

    try {
      if (editingUser) {
        // 更新用户
        await api.put(`/users/${editingUser.id}`, formData);
        setSuccess('用户更新成功');
      } else {
        // 创建用户
        await api.post('/users', formData);
        setSuccess('用户创建成功');
      }
      
      handleCloseDialog();
      loadUsers();
      
      // 3秒后清除成功消息
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '操作失败');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('确定要删除这个用户吗？')) {
      return;
    }

    try {
      await api.delete(`/users/${userId}`);
      setSuccess('用户删除成功');
      loadUsers();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '删除失败');
    }
  };

  const getRoleName = (roleId) => {
    const roles = { 1: '管理员', 2: '学生', 3: '裁判员' };
    return roles[roleId] || '未知';
  };

  const getRoleColor = (roleId) => {
    const colors = { 1: 'error', 2: 'primary', 3: 'success' };
    return colors[roleId] || 'default';
  };

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" gutterBottom>
            用户管理
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            新增用户
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>用户名</TableCell>
                <TableCell>真实姓名</TableCell>
                <TableCell>角色</TableCell>
                <TableCell>院系</TableCell>
                <TableCell>邮箱</TableCell>
                <TableCell>手机号</TableCell>
                <TableCell>状态</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.id}</TableCell>
                    <TableCell>{user.username}</TableCell>
                    <TableCell>{user.realName || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={getRoleName(user.roleId)}
                        color={getRoleColor(user.roleId)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{user.deptName || '-'}</TableCell>
                    <TableCell>{user.email || '-'}</TableCell>
                    <TableCell>{user.phone || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={user.status === 1 ? '启用' : '禁用'}
                        color={user.status === 1 ? 'success' : 'default'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenDialog(user)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(user.id)}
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
            count={users.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="每页条数"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
          />
        </TableContainer>

        {/* 新增/编辑对话框 */}
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            {editingUser ? '编辑用户' : '新增用户'}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                label="用户名"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                fullWidth
                required
                disabled={!!editingUser}
              />
              <TextField
                label="密码"
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                fullWidth
                helperText={editingUser ? '留空表示不修改密码' : '必填'}
                required={!editingUser}
              />
              <TextField
                label="真实姓名"
                value={formData.realName}
                onChange={(e) => setFormData({ ...formData, realName: e.target.value })}
                fullWidth
              />
              <TextField
                label="邮箱"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                fullWidth
              />
              <TextField
                label="手机号"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>性别</InputLabel>
                <Select
                  value={formData.gender}
                  label="性别"
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                >
                  <MenuItem value={1}>男</MenuItem>
                  <MenuItem value={2}>女</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>角色</InputLabel>
                <Select
                  value={formData.roleId}
                  label="角色"
                  onChange={(e) => setFormData({ ...formData, roleId: e.target.value })}
                >
                  <MenuItem value={1}>管理员</MenuItem>
                  <MenuItem value={2}>学生</MenuItem>
                  <MenuItem value={3}>裁判员</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>院系</InputLabel>
                <Select
                  value={formData.deptId || ''}
                  label="院系"
                  onChange={(e) => setFormData({ ...formData, deptId: e.target.value })}
                >
                  <MenuItem value="">无</MenuItem>
                  {departments.map((dept) => (
                    <MenuItem key={dept.id} value={dept.id}>{dept.deptName}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>状态</InputLabel>
                <Select
                  value={formData.status}
                  label="状态"
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                >
                  <MenuItem value={1}>启用</MenuItem>
                  <MenuItem value={0}>禁用</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingUser ? '更新' : '创建'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default UserManagement;
