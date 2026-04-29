import api from './api';

/**
 * 认证服务
 */
class AuthService {
  /**
   * 用户登录
   */
  async login(username, password) {
    const result = await api.post('/auth/login', { username, password });
    // axios 响应拦截器已经返回了 response.data
    // 后端返回的是 Result 对象，结构为 { code, message, data }
    // data 里面才是 JwtAuthenticationResponse { token, username, userId, roleCode, roleName }
    if (result.code === 200 && result.data) {
      const loginData = result.data;
      // 保存 token 和用户信息到 localStorage
      localStorage.setItem('token', loginData.token);
      localStorage.setItem('user', JSON.stringify(loginData));
    }
    return result;
  }

  /**
   * 用户登出
   */
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/login';
  }

  /**
   * 获取当前用户信息
   */
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      return JSON.parse(userStr);
    }
    return null;
  }

  /**
   * 获取 Token
   */
  getToken() {
    return localStorage.getItem('token');
  }

  /**
   * 检查是否已登录
   */
  isAuthenticated() {
    return !!this.getToken();
  }

  /**
   * 获取用户角色
   */
  getUserRole() {
    const user = this.getCurrentUser();
    return user ? user.roleCode : null;
  }
}

export default new AuthService();
