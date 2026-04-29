import api from './api';

/**
 * 报名服务
 */
class EnrollmentService {
  /**
   * 获取所有报名
   */
  async getAllEnrollments() {
    return await api.get('/enrollments');
  }

  /**
   * 获取我的报名
   */
  async getMyEnrollments(studentId) {
    return await api.get(`/enrollments/my?studentId=${studentId}`);
  }

  /**
   * 获取项目的报名列表
   */
  async getEnrollmentsByItemId(itemId) {
    return await api.get(`/enrollments/item/${itemId}`);
  }

  /**
   * 学生报名
   */
  async enroll(studentId, itemId) {
    return await api.post('/enrollments', { studentId, itemId });
  }

  /**
   * 审核报名
   */
  async auditEnrollment(id, status, remark = '') {
    return await api.put(`/enrollments/${id}/audit`, null, {
      params: { status, remark }
    });
  }

  /**
   * 取消报名
   */
  async cancelEnrollment(id) {
    return await api.delete(`/enrollments/${id}`);
  }
}

export default new EnrollmentService();
