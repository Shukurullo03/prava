import * as adminService from '../services/admin.service.js';

export default {
  async getUsers(req, res) {
    try {
      const users = await adminService.getAllUsers();
      res.json(users);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  async getApplications(req, res) {
    try {
      const apps = await adminService.getAllApplications();
      res.json(apps);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  async updateApplicationStatus(req, res) {
    try {
      const { status } = req.body;
      const app = await adminService.updateApplicationStatus(req.params.id, status);
      res.json({ message: 'Holat yangilandi', application: app });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
}
