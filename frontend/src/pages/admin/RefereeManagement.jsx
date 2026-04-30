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
  CircularProgress,
} from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import Layout from '../../components/Layout';
import api from '../../services/api';
import { extractApiArray, showSuccess } from '../../utils/helpers';

const RefereeManagement = () => {
  const [referees, setReferees] = useState([]);
  const [allMeets, setAllMeets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // 权限管理对话框
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedReferee, setSelectedReferee] = useState(null);
  const [refereeMeets, setRefereeMeets] = useState([]);
  const [selectedMeetId, setSelectedMeetId] = useState('');
  const [dialogLoading, setDialogLoading] = useState(false);

  useEffect(() => {
    loadReferees();
    loadAllMeets();
  }, []);

  const loadReferees = async () => {
    setLoading(true);
    try {
      const result = await api.get('/users');
      const allUsers = result.data && Array.isArray(result.data) ? result.data : [];
      // 角色 3 = 裁判员
      setReferees(allUsers.filter(u => u.roleId === 3));
    } catch (err) {
      setError('加载裁判列表失败');
    } finally {
      setLoading(false);
    }
  };

  const loadAllMeets = async () => {
    try {
      const response = await api.get('/sports-meets');
      setAllMeets(extractApiArray(response));
    } catch (err) {
      // 静默处理
    }
  };

  const loadRefereeMeets = async (userId) => {
    setDialogLoading(true);
    try {
      const response = await api.get(`/referee-sports-meets/referee/${userId}`);
      const meets = response.data && Array.isArray(response.data) ? response.data : [];
      setRefereeMeets(meets);
    } catch (err) {
      setError('加载裁判权限失败');
    } finally {
      setDialogLoading(false);
    }
  };

  const handleOpenDialog = async (referee) => {
    setSelectedReferee(referee);
    setSelectedMeetId('');
    setOpenDialog(true);
    await loadRefereeMeets(referee.id);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedReferee(null);
    setRefereeMeets([]);
    setSelectedMeetId('');
  };

  const handleAssign = async () => {
    if (!selectedMeetId) return;
    try {
      await api.post('/referee-sports-meets', null, {
        params: { userId: selectedReferee.id, sportsMeetId: selectedMeetId },
      });
      showSuccess(setSuccess, '权限分配成功');
      setSelectedMeetId('');
      await loadRefereeMeets(selectedReferee.id);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '分配失败');
    }
  };

  const handleRemove = async (sportsMeetId) => {
    if (!window.confirm('确定要移除该运动会的管理权限吗？')) return;
    try {
      await api.delete('/referee-sports-meets', {
        params: { userId: selectedReferee.id, sportsMeetId },
      });
      showSuccess(setSuccess, '权限移除成功');
      await loadRefereeMeets(selectedReferee.id);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '移除失败');
    }
  };

  // 未被分配的运动会（用于下拉选择）
  const availableMeets = allMeets.filter(
    meet => !refereeMeets.some(rm => rm.sportsMeet?.id === meet.id)
  );

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4">裁判权限管理</Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>用户名</TableCell>
                <TableCell>真实姓名</TableCell>
                <TableCell>邮箱</TableCell>
                <TableCell>已分配运动会</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : referees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">暂无裁判员</TableCell>
                </TableRow>
              ) : (
                referees.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((referee) => (
                  <TableRow key={referee.id}>
                    <TableCell>{referee.id}</TableCell>
                    <TableCell>{referee.username}</TableCell>
                    <TableCell>{referee.realName || '-'}</TableCell>
                    <TableCell>{referee.email || '-'}</TableCell>
                    <TableCell>
                      <RefereeMeetsChip refereeId={referee.id} />
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<SecurityIcon />}
                        onClick={() => handleOpenDialog(referee)}
                      >
                        管理权限
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={referees.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="每页条数"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
          />
        </TableContainer>

        {/* 权限管理对话框 */}
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            权限管理 - {selectedReferee?.realName || selectedReferee?.username}
          </DialogTitle>
          <DialogContent>
            {dialogLoading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
                <CircularProgress />
              </Box>
            ) : (
              <Stack spacing={2} sx={{ mt: 1 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  已分配的运动会权限：
                </Typography>
                {refereeMeets.length === 0 ? (
                  <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                    暂无权限，请在下方的下拉框中分配
                  </Typography>
                ) : (
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {refereeMeets.map((rm) => (
                      <Chip
                        key={rm.id}
                        label={rm.sportsMeet?.meetName || `运动会 #${rm.sportsMeet?.id}`}
                        onDelete={() => handleRemove(rm.sportsMeet?.id)}
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Stack>
                )}

                <Box sx={{ borderTop: 1, borderColor: 'divider', pt: 2 }}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                    添加新权限：
                  </Typography>
                  <Stack direction="row" spacing={1}>
                    <FormControl fullWidth size="small">
                      <InputLabel>选择运动会</InputLabel>
                      <Select
                        value={selectedMeetId}
                        label="选择运动会"
                        onChange={(e) => setSelectedMeetId(e.target.value)}
                      >
                        {availableMeets.length === 0 ? (
                          <MenuItem value="" disabled>已无可分配的运动会</MenuItem>
                        ) : (
                          availableMeets.map((meet) => (
                            <MenuItem key={meet.id} value={meet.id}>{meet.meetName}</MenuItem>
                          ))
                        )}
                      </Select>
                    </FormControl>
                    <Button
                      variant="contained"
                      startIcon={<AddIcon />}
                      onClick={handleAssign}
                      disabled={!selectedMeetId}
                    >
                      分配
                    </Button>
                  </Stack>
                </Box>
              </Stack>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>关闭</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

/**
 * 内联组件：在列表中展示裁判已分配的运动会名称
 */
const RefereeMeetsChip = ({ refereeId }) => {
  const [meets, setMeets] = useState([]);

  useEffect(() => {
    let cancelled = false;
    api.get(`/referee-sports-meets/referee/${refereeId}`)
      .then((response) => {
        if (!cancelled) {
          const data = response.data && Array.isArray(response.data) ? response.data : [];
          setMeets(data);
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [refereeId]);

  if (meets.length === 0) return <Typography variant="body2" color="text.secondary">-</Typography>;

  return (
    <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
      {meets.map((rm) => (
        <Chip
          key={rm.id}
          label={rm.sportsMeet?.meetName || `#${rm.sportsMeet?.id}`}
          size="small"
          color="primary"
          variant="outlined"
        />
      ))}
    </Stack>
  );
};

export default RefereeManagement;
