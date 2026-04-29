import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Container,
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import SportsSportsIcon from '@mui/icons-material/SportsSoccer';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await auth.login(username, password);
      console.log('登录响应:', result);
      const loginData = result.data;
      console.log('登录数据:', loginData);
      const roleCode = loginData.roleCode;
      console.log('角色编码:', roleCode);
      
      if (roleCode === 'ROLE_ADMIN') {
        navigate('/admin/dashboard', { replace: true });
      } else if (roleCode === 'ROLE_REFEREE') {
        navigate('/referee/dashboard', { replace: true });
      } else if (roleCode === 'ROLE_STUDENT') {
        navigate('/student/dashboard', { replace: true });
      } else {
        console.warn('未知角色编码:', roleCode, '，尝试从localStorage读取');
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
        const storedRole = storedUser.roleCode;
        if (storedRole === 'ROLE_ADMIN') {
          navigate('/admin/dashboard', { replace: true });
        } else if (storedRole === 'ROLE_REFEREE') {
          navigate('/referee/dashboard', { replace: true });
        } else if (storedRole === 'ROLE_STUDENT') {
          navigate('/student/dashboard', { replace: true });
        } else {
          navigate('/');
        }
      }
    } catch (err) {
      console.error('登录错误:', err);
      console.error('错误响应:', err.response);
      console.error('错误数据:', err.response?.data);
      setError(err.response?.data?.message || err.message || '登录失败，请检查用户名和密码');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 4,
            width: '100%',
            borderRadius: 2,
          }}
        >
          {/* Logo 和标题 */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <SportsSportsIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
              高校运动会管理系统
            </Typography>
            <Typography variant="body2" color="text.secondary">
              University Sports Management System
            </Typography>
          </Box>

          {/* 错误提示 */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* 登录表单 */}
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="用户名"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              margin="normal"
              required
              autoComplete="username"
              autoFocus
            />

            <TextField
              fullWidth
              label="密码"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              margin="normal"
              required
              autoComplete="current-password"
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ mt: 3, mb: 2 }}
            >
              {loading ? '登录中...' : '登录'}
            </Button>
          </form>

          {/* 测试账号提示 */}
          <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary">
              <strong>测试账号：</strong>
              <br />
              管理员：admin / admin123
              <br />
              学生：student / student123
              <br />
              裁判员：referee / referee123
            </Typography>
          </Box>
          
          {/* 注册链接 */}
          <Box sx={{ mt: 2, textAlign: 'center' }}>
            <Typography variant="body2">
              还没有账号？{' '}
              <Button
                variant="text"
                size="small"
                onClick={() => navigate('/register')}
              >
                立即注册
              </Button>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default Login;
