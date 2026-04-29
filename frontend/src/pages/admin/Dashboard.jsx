import React from 'react';
import { Typography, Grid, Paper } from '@mui/material';
import Layout from '../../components/Layout';

const AdminDashboard = () => {
  return (
    <Layout>
      <Typography variant="h4" gutterBottom>
        管理员控制台
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              系统概况
            </Typography>
            <Typography variant="body2" color="text.secondary">
              欢迎使用高校运动会管理系统后台
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              快速操作
            </Typography>
            <Typography variant="body2" color="text.secondary">
              您可以管理用户、运动会、项目和成绩
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Layout>
  );
};

export default AdminDashboard;
