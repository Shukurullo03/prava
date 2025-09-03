import {
  registerService,
  loginService,
  getMeService
} from '../services/auth.service.js';

export default {
  async register(req, res) {
    try {
      const newUser = await registerService(req.body);
      res.status(201).json({ message: 'Foydalanuvchi muvaffaqiyatli ro‘yxatdan o‘tdi', userId: newUser.id });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async login(req, res) {
    try {
      const token = await loginService(req.body);
      res.json({ message: 'Tizimga kirildi', token });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  async getMe(req, res) {
    try {
      const user = await getMeService(req.user.id);
      res.json(user);
    } catch (err) {
      res.status(500).json({ message: 'Xatolik', error: err.message });
    }
  }
}
