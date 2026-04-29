import axios from 'axios';

// API 基础 URL
const API_BASE_URL = 'http://localhost:8081/api';

// 创建 axios 实例
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 添加请求日志
api.interceptors.request.use(
  (config) => {
    console.log('请求URL:', config.url);
    console.log('请求参数:', config.params);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 请求拦截器 - 添加 JWT Token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 响应拦截器 - 处理错误
api.interceptors.response.use(
  (response) => {
    const responseData = response.data;
    if (responseData && responseData.code !== undefined && responseData.code !== 200) {
      const error = new Error(responseData.message || '操作失败');
      error.response = response;
      return Promise.reject(error);
    }
    return responseData;
  },
  (error) => {
    if (error.response && error.response.status === 401 && !error.config.url.includes('/auth/login')) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    if (error.response?.data?.message) {
      error.message = error.response.data.message;
    }
    return Promise.reject(error);
  }
);

export default api;
