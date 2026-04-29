import React from 'react';
import { Container, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import SportsSportsIcon from '@mui/icons-material/SportsSoccer';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <SportsSportsIcon sx={{ fontSize: 100, color: 'primary.main', mb: 3 }} />
        
        <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
          高校运动会管理系统
        </Typography>
        
        <Typography variant="h5" color="text.secondary" paragraph>
          University Sports Management System
        </Typography>
        
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          欢迎使用高校运动会管理系统！这是一个 comprehensive 的运动会管理平台，
          <br />
          为管理员、裁判员和学生提供全方位的赛事管理服务。
        </Typography>

        <Box sx={{ mt: 4, display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/login')}
          >
            登录系统
          </Button>
          
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/register')}
          >
            注册账号
          </Button>
          
          <Button
            variant="outlined"
            size="large"
            onClick={() => window.open('http://localhost:8081/api/test/health', '_blank')}
          >
            测试 API 接口
          </Button>
        </Box>

        <Box sx={{ mt: 6, p: 3, bgcolor: 'grey.50', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            系统特色
          </Typography>
          <Box sx={{ display: 'flex', gap: 4, mt: 2 }}>
            <Box>
              <Typography variant="body2" color="text.secondary">
                🏃‍♂️ 运动项目管理
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                📊 成绩录入查询
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                👥 多角色权限管理
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default Home;
