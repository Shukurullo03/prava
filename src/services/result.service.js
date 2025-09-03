import Result from '../models/result.model.js';

export default {
  async saveResult(data) {
    return await Result.create(data);
  },

  async getMyResults(userId) {
    return await Result.findAll({ where: { userId } });
  },

  async getStatistics() {
    const results = await Result.findAll();

    const totalUsers = results.length;
    const totalCorrect = results.reduce((sum, r) => sum + r.correct, 0);
    const avgCorrect = totalUsers > 0 ? totalCorrect / totalUsers : 0;

    return {
      totalUsers,
      avgCorrect: parseFloat(avgCorrect.toFixed(2)),
      maxCorrect: Math.max(...results.map(r => r.correct), 0),
      minCorrect: Math.min(...results.map(r => r.correct), 0)
    };
  }
};
