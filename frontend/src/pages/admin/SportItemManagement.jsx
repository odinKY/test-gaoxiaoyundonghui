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
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  Stack,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Layout from '../../components/Layout';
import api from '../../services/api';

const SportItemManagement = () => {
  const [items, setItems] = useState([]);
  const [sportsMeets, setSportsMeets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    itemName: '',
    itemCode: '',
    sportsMeetId: '',
    itemType: 1,
    genderLimit: 0,
    teamSize: 0,
    maxParticipants: 0,
    ruleDescription: '',
    hasPreliminary: 1,
    hasFinal: 1,
    scoringRule: '',
    sortDirection: 'ASC',
    status: 1,
  });

  const token = localStorage.getItem('token');

  useEffect(() => {
    loadItems();
    loadSportsMeets();
  }, []);

  const loadItems = async () => {
    setLoading(true);
    try {
      const result = await api.get('/sport-items');
      if (result.data && Array.isArray(result.data)) {
        setItems(result.data);
      } else {
        setItems([]);
      }
    } catch (err) {
      setError('加载项目列表失败');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSportsMeets = async () => {
    try {
      const result = await api.get('/sports-meets');
      if (result.data && Array.isArray(result.data)) {
        setSportsMeets(result.data);
      } else {
        setSportsMeets([]);
      }
    } catch (err) {
      console.error('加载运动会列表失败', err);
    }
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenDialog = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        itemName: item.itemName || '',
        itemCode: item.itemCode || '',
        sportsMeetId: item.sportsMeet?.id || '',
        itemType: item.itemType || 1,
        genderLimit: item.genderLimit || 0,
        teamSize: item.teamSize || 0,
        maxParticipants: item.maxParticipants || 0,
        ruleDescription: item.ruleDescription || '',
        hasPreliminary: item.hasPreliminary ?? 1,
        hasFinal: item.hasFinal ?? 1,
        scoringRule: item.scoringRule || '',
        sortDirection: item.sortDirection || 'ASC',
        status: item.status ?? 1,
      });
    } else {
      setEditingItem(null);
      setFormData({
        itemName: '',
        itemCode: '',
        sportsMeetId: '',
        itemType: 1,
        genderLimit: 0,
        teamSize: 0,
        maxParticipants: 0,
        ruleDescription: '',
        hasPreliminary: 1,
        hasFinal: 1,
        scoringRule: '',
        sortDirection: 'ASC',
        status: 1,
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingItem(null);
  };

  const handleSubmit = async () => {
    setError('');
    setSuccess('');

    try {
      // 构造提交数据，将 sportsMeetId 转换为 sportsMeet 对象
      const submitData = {
        ...formData,
        sportsMeet: formData.sportsMeetId ? { id: formData.sportsMeetId } : null,
      };
      // 删除 sportsMeetId 字段，因为后端不需要
      delete submitData.sportsMeetId;

      if (editingItem) {
        await api.put(`/sport-items/${editingItem.id}`, submitData);
        setSuccess('项目更新成功');
      } else {
        await api.post('/sport-items', submitData);
        setSuccess('项目创建成功');
      }
      
      handleCloseDialog();
      loadItems();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || '操作失败');
    }
  };

  const handleDelete = async (itemId) => {
    if (!window.confirm('确定要删除这个项目吗？')) {
      return;
    }

    try {
      await api.delete(`/sport-items/${itemId}`);
      setSuccess('项目删除成功');
      loadItems();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || err.message || '删除失败');
    }
  };

  const getTypeColor = (type) => {
    const colors = { '田赛': 'primary', '径赛': 'success', '全能': 'secondary' };
    return colors[type] || 'default';
  };

  const getStatusLabel = (status) => {
    const labels = { 1: '启用', 0: '禁用' };
    return labels[status] || '未知';
  };

  const getStatusColor = (status) => {
    const colors = { 1: 'success', 0: 'error' };
    return colors[status] || 'default';
  };

  return (
    <Layout>
      <Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" gutterBottom>
            项目管理
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
          >
            新增项目
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>项目名称</TableCell>
                <TableCell>所属运动会</TableCell>
                <TableCell>类型</TableCell>
                <TableCell>最大人数</TableCell>
                <TableCell>状态</TableCell>
                <TableCell>操作</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>{item.id}</TableCell>
                    <TableCell>{item.itemName}</TableCell>
                    <TableCell>{item.sportsMeet?.meetName || '-'}</TableCell>
                    <TableCell>
                      <Chip
                        label={item.itemType === 1 ? '个人项目' : '团体项目'}
                        color={item.itemType === 1 ? 'primary' : 'secondary'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{item.maxParticipants || '不限'}</TableCell>
                    <TableCell>
                      <Chip
                        label={getStatusLabel(item.status)}
                        color={getStatusColor(item.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton
                          size="small"
                          color="primary"
                          onClick={() => handleOpenDialog(item)}
                        >
                          <EditIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() => handleDelete(item.id)}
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
            count={items.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            labelRowsPerPage="每页条数"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} 共 ${count} 条`}
          />
        </TableContainer>

        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
          <DialogTitle>
            {editingItem ? '编辑项目' : '新增项目'}
          </DialogTitle>
          <DialogContent>
            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                label="项目名称"
                value={formData.itemName}
                onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
                fullWidth
                required
              />
              <TextField
                label="项目编码"
                value={formData.itemCode}
                onChange={(e) => setFormData({ ...formData, itemCode: e.target.value })}
                fullWidth
                required
              />
              <FormControl fullWidth required>
                <InputLabel>所属运动会</InputLabel>
                <Select
                  value={formData.sportsMeetId}
                  label="所属运动会"
                  onChange={(e) => setFormData({ ...formData, sportsMeetId: parseInt(e.target.value) })}
                >
                  {sportsMeets.map((meet) => (
                    <MenuItem key={meet.id} value={meet.id}>
                      {meet.meetName}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel>项目类型</InputLabel>
                <Select
                  value={formData.itemType}
                  label="项目类型"
                  onChange={(e) => setFormData({ ...formData, itemType: parseInt(e.target.value) })}
                >
                  <MenuItem value={1}>个人项目</MenuItem>
                  <MenuItem value={2}>团体项目</MenuItem>
                </Select>
              </FormControl>
              {formData.itemType === 2 && (
                <TextField
                  label="团体项目每队人数"
                  type="number"
                  value={formData.teamSize}
                  onChange={(e) => setFormData({ ...formData, teamSize: parseInt(e.target.value) })}
                  fullWidth
                  required
                  inputProps={{ min: 2 }}
                  helperText="团体项目必须设置每队人数"
                />
              )}
              <FormControl fullWidth>
                <InputLabel>性别限制</InputLabel>
                <Select
                  value={formData.genderLimit}
                  label="性别限制"
                  onChange={(e) => setFormData({ ...formData, genderLimit: parseInt(e.target.value) })}
                >
                  <MenuItem value={0}>不限</MenuItem>
                  <MenuItem value={1}>男</MenuItem>
                  <MenuItem value={2}>女</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="最大参与人数（0表示不限）"
                type="number"
                value={formData.maxParticipants}
                onChange={(e) => setFormData({ ...formData, maxParticipants: parseInt(e.target.value) })}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>有预赛</InputLabel>
                <Select
                  value={formData.hasPreliminary}
                  label="有预赛"
                  onChange={(e) => setFormData({ ...formData, hasPreliminary: parseInt(e.target.value) })}
                >
                  <MenuItem value={1}>是</MenuItem>
                  <MenuItem value={0}>否</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>有决赛</InputLabel>
                <Select
                  value={formData.hasFinal}
                  label="有决赛"
                  onChange={(e) => setFormData({ ...formData, hasFinal: parseInt(e.target.value) })}
                >
                  <MenuItem value={1}>是</MenuItem>
                  <MenuItem value={0}>否</MenuItem>
                </Select>
              </FormControl>
              <FormControl fullWidth required>
                <InputLabel>成绩排序方向</InputLabel>
                <Select
                  value={formData.sortDirection}
                  label="成绩排序方向"
                  onChange={(e) => setFormData({ ...formData, sortDirection: e.target.value })}
                >
                  <MenuItem value="ASC">升序（数值越小排名越高，如田径计时）</MenuItem>
                  <MenuItem value="DESC">降序（数值越大排名越高，如篮球得分）</MenuItem>
                </Select>
              </FormControl>
              <TextField
                label="计分规则"
                value={formData.scoringRule}
                onChange={(e) => setFormData({ ...formData, scoringRule: e.target.value })}
                fullWidth
              />
              <TextField
                label="规则说明"
                value={formData.ruleDescription}
                onChange={(e) => setFormData({ ...formData, ruleDescription: e.target.value })}
                fullWidth
                multiline
                rows={3}
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>取消</Button>
            <Button onClick={handleSubmit} variant="contained">
              {editingItem ? '更新' : '创建'}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default SportItemManagement;
