import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Layout from '../../components/Layout';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Snackbar,
} from '@mui/material';

const Profile = () => {
  const [formData, setFormData] = useState({
    realName: '',
    gender: 1,
    phone: '',
    email: '',
    studentId: '',
    deptName: '',
  });
  
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const auth = useAuth();

  const loadUserProfile = async () => {
    setLoading(true);
    try {
      const result = await api.get('/users/current');
      if (result.data) {
        setFormData({
          realName: result.data.realName || '',
          gender: result.data.gender || 1,
          phone: result.data.phone || '',
          email: result.data.email || '',
          studentId: result.data.studentId || '',
          deptName: result.data.deptName || '未分配',
        });
      }
    } catch (err) {
      setError('加载个人信息失败');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUserProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'gender' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const result = await api.put('/users/profile', formData);
      if (result.code === 200 || result.status === 200) {
        setSuccess('个人信息修改成功');
        setOpenSnackbar(true);
        // 更新本地存储的用户信息
        const updatedUser = {
          ...auth.user,
          ...formData,
        };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        // 重新加载用户信息
        loadUserProfile();
      } else {
        setError('个人信息修改失败');
      }
    } catch (err) {
      setError('个人信息修改失败');
    } finally {
      setSaving(false);
    }
  };

  const handleCloseSnackbar = () => {
    setOpenSnackbar(false);
  };
  
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value,
    }));
  };
  
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    
    // 验证新密码和确认密码是否一致
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setError('新密码和确认密码不一致');
      return;
    }
    
    setSaving(true);
    setError('');
    try {
      const result = await api.put('/users/password', passwordData);
      if (result.code === 200 || result.status === 200) {
        setSuccess('密码修改成功');
        setOpenSnackbar(true);
        // 清空密码表单
        setPasswordData({
          oldPassword: '',
          newPassword: '',
          confirmPassword: '',
        });
      } else {
        setError('密码修改失败');
      }
    } catch (err) {
      setError('密码修改失败');
      // 静默处理错误
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
    <Box maxWidth="md" mx="auto">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          个人信息
        </Typography>
        <Typography variant="body1" color="text.secondary">
          修改个人基本信息
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity="success" sx={{ width: '100%' }}>
          {success}
        </Alert>
      </Snackbar>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Card>
            <CardContent>
              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="真实姓名"
                  name="realName"
                  value={formData.realName}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                
                <TextField
                  fullWidth
                  label="性别"
                  name="gender"
                  select
                  SelectProps={{
                    native: true,
                  }}
                  value={formData.gender}
                  onChange={handleChange}
                  margin="normal"
                  required
                >
                  <option value={1}>男</option>
                  <option value={2}>女</option>
                </TextField>
                
                <TextField
                  fullWidth
                  label="手机号"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                
                <TextField
                  fullWidth
                  label="邮箱"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                
                <TextField
                  fullWidth
                  label="学号"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleChange}
                  margin="normal"
                  required
                />
                
                <TextField
                  fullWidth
                  label="所属院系"
                  value={formData.deptName}
                  margin="normal"
                  disabled
                  InputProps={{ readOnly: true }}
                />
                
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={saving}
                  >
                    {saving ? '保存中...' : '保存修改'}
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>

          {/* 密码修改表单 */}
          <Card sx={{ mt: 4 }}>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                修改密码
              </Typography>
              <form onSubmit={handlePasswordSubmit}>
                <TextField
                  fullWidth
                  label="旧密码"
                  name="oldPassword"
                  type="password"
                  value={passwordData.oldPassword}
                  onChange={handlePasswordChange}
                  margin="normal"
                  required
                />
                
                <TextField
                  fullWidth
                  label="新密码"
                  name="newPassword"
                  type="password"
                  value={passwordData.newPassword}
                  onChange={handlePasswordChange}
                  margin="normal"
                  required
                />
                
                <TextField
                  fullWidth
                  label="确认新密码"
                  name="confirmPassword"
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={handlePasswordChange}
                  margin="normal"
                  required
                />
                
                <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={saving}
                  >
                    {saving ? '保存中...' : '修改密码'}
                  </Button>
                </Box>
              </form>
            </CardContent>
          </Card>
        </>
      )}
    </Box>
    </Layout>
  );
};

export default Profile;