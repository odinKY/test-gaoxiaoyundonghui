import api from './api';

/**
 * 用户服务
 */
class UserService {
  /**
   * 获取所有用户
   */
  async getAllUsers() {
    return await api.get('/users');
  }

  /**
   * 根据 ID 获取用户
   */
  async getUserById(id) {
    return await api.get(`/users/${id}`);
  }

  /**
   * 创建用户
   */
  async createUser(userData) {
    return await api.post('/users', userData);
  }

  /**
   * 更新用户
   */
  async updateUser(id, userData) {
    return await api.put(`/users/${id}`, userData);
  }

  /**
   * 删除用户
   */
  async deleteUser(id) {
    return await api.delete(`/users/${id}`);
  }

  /**
   * 重置密码
   */
  async resetPassword(id, newPassword) {
    return await api.put(`/users/${id}/password`, `"${newPassword}"`);
  }

  /**
   * 搜索用户
   */
  async searchUsers(keyword) {
    return await api.get(`/users/search?keyword=${encodeURIComponent(keyword)}`);
  }
}

export default new UserService();
