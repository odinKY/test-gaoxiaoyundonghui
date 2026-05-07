import React, { useState, useEffect } from 'react';
import { Box, Typography, Grid, Paper, Card, CardContent, CardHeader, Divider, Avatar } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import Layout from '../../components/Layout';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import { extractApiArray } from '../../utils/helpers';

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [stats, setStats] = useState([
    { title: '已报名项目', value: 0, color: 'primary' },
    { title: '已完成项目', value: 0, color: 'success' },
    { title: '待完成项目', value: 0, color: 'warning' },
  ]);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const loadStats = async () => {
      if (!user?.userId) return;
      try {
        const response = await api.get('/enrollments/my');
        const enrollments = extractApiArray(response);
        const approved = enrollments.filter(e => e.status === 1);
        const completed = approved.filter(e => e.hasScore === true).length;
        const pending = approved.filter(e => e.hasScore !== true).length;
        setStats([
          { title: '已报名项目', value: approved.length, color: 'primary' },
          { title: '已完成项目', value: completed, color: 'success' },
          { title: '待完成项目', value: pending, color: 'warning' },
        ]);
      } catch (err) {
        // 静默处理错误
      }
    };
    loadStats();
  }, [user?.userId, refreshKey]);

  useEffect(() => {
    if (location.pathname === '/student') {
      setRefreshKey(k => k + 1);
    }
  }, [location.pathname]);

  return (
    <Layout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          学生工作台
        </Typography>
        <Typography variant="body1" color="text.secondary">
          欢迎回来，{user?.realName || user?.username}！
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* 用户信息卡片 */}
        <Grid item xs={12} md={4}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Avatar sx={{ width: 80, height: 80, mr: 3 }}>
                {user?.realName?.[0] || user?.username?.[0]}
              </Avatar>
              <Box>
                <Typography variant="h6">{user?.realName || user?.username}</Typography>
                <Typography variant="body2" color="text.secondary">
                  学生
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  学号: {user?.studentId || '-'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  院系: {user?.deptName || '未分配'}
                </Typography>
              </Box>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                邮箱: {user?.email || '-'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                手机号: {user?.phone || '-'}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* 统计卡片 */}
        {stats.map((stat, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card>
              <CardHeader title={stat.title} />
              <CardContent>
                <Typography variant="h3" color={stat.color}>
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}

        {/* 快速操作 */}
        <Grid item xs={12}>
          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              快速操作
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Box 
                sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 2, flex: 1, minWidth: 200, cursor: 'pointer', '&:hover': { bgcolor: '#f5f5f5' } }}
                onClick={() => navigate('/student/scores')}
              >
                <Typography variant="subtitle1">查看我的成绩</Typography>
                <Typography variant="body2" color="text.secondary">
                  查看所有已完成项目的成绩
                </Typography>
              </Box>
              <Box 
                sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 2, flex: 1, minWidth: 200, cursor: 'pointer', '&:hover': { bgcolor: '#f5f5f5' } }}
                onClick={() => navigate('/student/enrollments')}
              >
                <Typography variant="subtitle1">报名管理</Typography>
                <Typography variant="body2" color="text.secondary">
                  管理我的项目报名
                </Typography>
              </Box>
              <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 2, flex: 1, minWidth: 200 }}>
                <Typography variant="subtitle1">个人信息</Typography>
                <Typography variant="body2" color="text.secondary">
                  修改个人信息和密码
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Layout>
  );
};

export default StudentDashboard;