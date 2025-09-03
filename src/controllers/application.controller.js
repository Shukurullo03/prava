import {
  createApplicationService,
  getUserApplicationsService,
  getAllApplicationsService,
  updateApplicationStatusService
} from '../services/application.service.js';

export default {
  async createApplication(req, res) {
    try {
      const newApp = await createApplicationService(req.body, req.user.id);
      res.status(201).json({ message: 'Ariza yuborildi', application: newApp });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async getMyApplications(req, res) {
    try {
      const apps = await getUserApplicationsService(req.user.id);
      res.json(apps);
    } catch (err) {
      res.status(500).json({ message: 'Xatolik', error: err.message });
    }
  },

  // 🟢 Admin: barcha arizalarni ko‘rish
  async getAllApplications(req, res) {
    try {
      if (req.user.role !== 'admin') return res.status(403).json({ message: 'Ruxsat yo‘q' });
      const allApps = await getAllApplicationsService();
      res.json(allApps);
    } catch (err) {
      res.status(500).json({ message: 'Server xatosi', error: err.message });
    }
  },

  // 🟢 Admin: ariza statusini yangilash
  async updateApplicationStatus(req, res) {
    try {
      if (req.user.role !== 'admin') return res.status(403).json({ message: 'Ruxsat yo‘q' });

      const { status } = req.body;
      const { id } = req.params;

      if (!['approved', 'rejected'].includes(status)) {
        return res.status(400).json({ message: 'Status noto‘g‘ri' });
      }

      const updated = await updateApplicationStatusService(id, status);
      res.json({ message: 'Status yangilandi', updated });
    } catch (err) {
      res.status(500).json({ message: 'Xatolik', error: err.message });
    }
  }
};
