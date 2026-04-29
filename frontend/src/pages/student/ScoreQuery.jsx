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
  Chip,
  Alert,
  Stack,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
} from '@mui/material';
import Layout from '../../components/Layout';
import api from '../../services/api';

const StudentScoreQuery = () => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState({
    stage: '',
  });

  // 加载成绩列表
  useEffect(() => {
    loadScores();
  }, [filter.stage]);

  const loadScores = async () => {
    setLoading(true);
    try {
      const result = await api.get('/scores/student');
      let scoreList = [];
      if (result && Array.isArray(result.data)) {
        scoreList = result.data;
      } else if (Array.isArray(result)) {
        scoreList = result;
      }
      if (filter.stage) {
        scoreList = scoreList.filter(score => score.stage === parseInt(filter.stage));
      }
      setScores(scoreList);
    } catch (err) {
      setError('加载成绩列表失败');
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

  const handleFilterChange = (event) => {
    setFilter({ ...filter, [event.target.name]: event.target.value });
  };

  const getStageName = (stage) => {
    const stages = { 1: '预赛', 2: '决赛' };
    return stages[stage] || '未知';
  };

  const getVerifyStatus = (status) => {
    const statuses = { 0: '待核实', 1: '已核实', 2: '已修改' };
    return statuses[status] || '未知';
  };

  const getStatusColor = (status) => {
    const colors = { 0: 'warning', 1: 'success', 2: 'info' };
    return colors[status] || 'default';
  };

  return (
    <Layout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          成绩查询
        </Typography>
        <Typography variant="body1" color="text.secondary">
          查看您的所有项目成绩
        </Typography>
      </Box>

      {/* 筛选器 */}
      <Box sx={{ mb: 3, p: 3, bgcolor: '#f5f5f5', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          筛选条件
        </Typography>
        <Stack direction="row" spacing={3} alignItems="end">
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>比赛阶段</InputLabel>
            <Select
              name="stage"
              value={filter.stage}
              label="比赛阶段"
              onChange={handleFilterChange}
            >
              <MenuItem value="">全部阶段</MenuItem>
              <MenuItem value={1}>预赛</MenuItem>
              <MenuItem value={2}>决赛</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="contained"
            onClick={loadScores}
            sx={{ ml: 2 }}
          >
            刷新数据
          </Button>
        </Stack>
      </Box>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>项目名称</TableCell>
              <TableCell>成绩</TableCell>
              <TableCell>排名</TableCell>
              <TableCell>比赛阶段</TableCell>
              <TableCell>审核状态</TableCell>
              <TableCell>录入时间</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {scores
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((score) => (
                <TableRow key={score.id}>
                  <TableCell>{score.itemName || score.sportItemName || '-'}</TableCell>
                  <TableCell>{score.scoreText || '-'}</TableCell>
                  <TableCell>{score.rank || '-'}</TableCell>
                  <TableCell>{getStageName(score.stage)}</TableCell>
                  <TableCell>
                    <Chip
                      label={getVerifyStatus(score.verifyStatus)}
                      color={getStatusColor(score.verifyStatus)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {score.createTime ? new Date(score.createTime).toLocaleString() : '-'}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={scores.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          labelRowsPerPage="每页条数"
          labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
        />
      </TableContainer>
    </Layout>
  );
};

export default StudentScoreQuery;