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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  Stack,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckIcon from '@mui/icons-material/Check';
import Layout from '../../components/Layout';
import api from '../../services/api';

const EnrollmentManagement = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const token = localStorage.getItem('token');

  useEffect(() => {
    loadEnrollments();
  }, []);

  const loadEnrollments = async () => {
    setLoading(true);
    try {
      const result = await api.get('/enrollments');
      if (result.data && Array.isArray(result.data)) {
        setEnrollments(result.data);
      } else {
        setEnrollments([]);
      }
    } catch (err) {
      setError('加载报名列表失败');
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

  const handleApprove = async (enrollmentId) => {
    try {
      await api.put(`/enrollments/${enrollmentId}/audit?status=1`);
      setSuccess('报名审核通过');
      loadEnrollments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '审核失败');
    }
  };

  const handleReject = async (enrollmentId) => {
    if (!window.confirm('确定要拒绝这个报名吗？')) {
      return;
    }

    try {
      await api.put(`/enrollments/${enrollmentId}/audit?status=2`);
      setSuccess('报名已拒绝');
      loadEnrollments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '操作失败');
    }
  };

  const handleDelete = async (enrollmentId) => {
    if (!window.confirm('确定要删除这个报名记录吗？')) {
      return;
    }

    try {
      await api.delete(`/enrollments/${enrollmentId}`);
      setSuccess('报名记录已删除');
      loadEnrollments();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '删除失败');
    }
  };

  const getStatusLabel = (status) => {
    const labels = { 0: '待审核', 1: '已通过', 2: '已拒绝' };
    return labels[status] || '未知';
  };

  const getStatusColor = (status) => {
    const colors = { 0: 'warning', 1: 'success', 2: 'error' };
    return colors[status] || 'default';
  };

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" gutterBottom>
            报名管理
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>学生</TableCell>
                <TableCell>运动会</TableCell>
                <TableCell>项目</TableCell>
                <TableCell>报名时间</TableCell>
                <TableCell>状态</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {enrollments
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((enrollment) => (
                  <TableRow key={enrollment.id}>
                    <TableCell>{enrollment.id}</TableCell>
                    <TableCell>{enrollment.studentName || '-'}</TableCell>
                    <TableCell>{enrollment.sportsMeetName || '-'}</TableCell>
                    <TableCell>{enrollment.itemName || '-'}</TableCell>
                    <TableCell>{enrollment.enrollmentTime?.split('T')[0] || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusLabel(enrollment.auditStatus)}
                        color={getStatusColor(enrollment.auditStatus)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        {enrollment.auditStatus === 0 && (
                          <>
                            <IconButton
                              size="small"
                              color="success"
                              onClick={() => handleApprove(enrollment.id)}
                              title="通过"
                            >
                              <CheckIcon />
                            </IconButton>
                            <IconButton
                              size="small"
                              color="error"
                              onClick={() => handleReject(enrollment.id)}
                              title="拒绝"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </>
                        )}
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(enrollment.id)}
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
            count={enrollments.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="每页条数"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
          />
        </TableContainer>
      </Box>
    </Layout>
  );
};

export default EnrollmentManagement;
