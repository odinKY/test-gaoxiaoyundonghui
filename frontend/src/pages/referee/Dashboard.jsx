import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import SportsScoreIcon from '@mui/icons-material/EmojiEvents';
import AssignmentIcon from '@mui/icons-material/Assignment';
import Layout from '../../components/Layout';

const RefereeDashboard = () => {
  return (
    <Layout>
      <Box>
        <Typography variant="h4" gutterBottom>
          裁判员工作台
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <SportsScoreIcon sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                  <Typography variant="h6">成绩录入</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  录入和修改学生比赛成绩
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AssignmentIcon sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
                  <Typography variant="h6">报名审核</Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  查看学生报名信息
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            欢迎使用高校运动会管理系统
          </Typography>
          <Typography variant="body2" color="text.secondary">
            作为裁判员，您可以录入和修改比赛成绩。请确保成绩录入准确无误。
          </Typography>
        </Paper>
      </Box>
    </Layout>
  );
};

export default RefereeDashboard;
