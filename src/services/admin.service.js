import User from '../models/user.model.js';
import Application from '../models/application.model.js';

export async function getAllUsers() {
  return await User.findAll({
    attributes: { exclude: ['password'] }
  });
}

export async function getAllApplications() {
  return await Application.findAll({ include: ['user'] });
}

export async function updateApplicationStatus(applicationId, status) {
  const app = await Application.findByPk(applicationId);
  if (!app) throw new Error('Ariza topilmadi');
  app.status = status;
  await app.save();
  return app;
}
