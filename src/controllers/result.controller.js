import resultService from '../services/result.service.js';

export default {
  async save(req, res) {
    try {
      const { total, correct } = req.body;
      const percentage = (correct / total) * 100;

      const result = await resultService.saveResult({
        total,
        correct,
        percentage,
        userId: req.user.id,
      });

      res.status(201).json({ message: 'Natija saqlandi', result });
    } catch (err) {
      res.status(500).json({ message: 'Server xatosi', error: err.message });
    }
  },

  async getMine(req, res) {
    try {
      const results = await resultService.getMyResults(req.user.id);
      res.json(results);
    } catch (err) {
      res.status(500).json({ message: 'Xatolik', error: err.message });
    }
  },

  async statistics(req, res) {
    try {
      if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Ruxsat yo‘q' });
      }

      const stats = await resultService.getStatistics();
      res.json(stats);
    } catch (err) {
      res.status(500).json({ message: 'Xatolik', error: err.message });
    }
  }
};
