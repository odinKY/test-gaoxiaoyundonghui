import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import Layout from '../../components/Layout';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardHeader,
  Divider,
  CircularProgress,
  Alert,
  Pagination,
} from '@mui/material';

const Announcement = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const auth = useAuth();

  const loadAnnouncements = async () => {
    setLoading(true);
    try {
      const result = await api.get('/announcements');
      if (result.data && Array.isArray(result.data)) {
        setAnnouncements(result.data);
        setTotalItems(result.data.length);
        setTotalPages(Math.ceil(result.data.length / 10));
      } else {
        setAnnouncements([]);
        setTotalItems(0);
        setTotalPages(1);
      }
    } catch (err) {
      setError('加载公告列表失败');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  return (
    <Layout>
    <Box maxWidth="md" mx="auto">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          公告查看
        </Typography>
        <Typography variant="body1" color="text.secondary">
          查看系统发布的所有公告
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {announcements.length === 0 ? (
            <Alert severity="info" sx={{ mb: 3 }}>
              暂无公告
            </Alert>
          ) : (
            <Box sx={{ mb: 3 }}>
              {announcements.map((announcement) => (
                <Card key={announcement.id} sx={{ mb: 3 }}>
                  <CardHeader
                    title={announcement.title}
                    subheader={`发布时间: ${new Date(announcement.createTime).toLocaleString()}`}
                  />
                  <Divider />
                  <CardContent>
                    <Typography variant="body1">
                      {announcement.content}
                    </Typography>
                  </CardContent>
                </Card>
              ))}
            </Box>
          )}

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={page}
                onChange={handlePageChange}
                color="primary"
              />
            </Box>
          )}
        </>
      )}
    </Box>
    </Layout>
  );
};

export default Announcement;