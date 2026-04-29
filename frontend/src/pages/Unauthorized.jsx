import React from 'react';
import { Typography } from '@mui/material';

const Unauthorized = () => {
  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <Typography variant="h3" color="error" gutterBottom>
        403 - 未授权访问
      </Typography>
      <Typography variant="body1">
        您没有权限访问此页面
      </Typography>
    </div>
  );
};

export default Unauthorized;
