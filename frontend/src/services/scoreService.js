import api from './api';

/**
 * 成绩服务
 */
class ScoreService {
  /**
   * 录入成绩
   */
  async inputScore(scoreData) {
    return await api.post('/scores', scoreData);
  }

  /**
   * 更新成绩
   */
  async updateScore(id, scoreData) {
    return await api.put(`/scores/${id}`, scoreData);
  }

  /**
   * 删除成绩
   */
  async deleteScore(id) {
    return await api.delete(`/scores/${id}`);
  }

  /**
   * 获取我的成绩
   */
  async getMyScores(studentId) {
    return await api.get(`/scores/my?studentId=${studentId}`);
  }

  /**
   * 获取项目的所有成绩
   */
  async getScoresByItemId(itemId) {
    return await api.get(`/scores/item/${itemId}`);
  }

  /**
   * 获取项目指定阶段的成绩
   */
  async getScoresByItemIdAndStage(itemId, stage) {
    return await api.get(`/scores/item/${itemId}/stage/${stage}`);
  }

  /**
   * 计算排名
   */
  async calculateRanking(itemId, stage) {
    return await api.post(`/scores/item/${itemId}/stage/${stage}/ranking`);
  }
}

export default new ScoreService();
