// ⬇️ services/application.service.js
import Application from '../models/application.model.js';
import User from '../models/user.model.js';

export async function createApplicationService(data, userId) {
  const existing = await Application.findOne({ where: { passportNumber: data.passportNumber } });
  if (existing) throw new Error('Bu pasport raqam bilan ariza mavjud');

  const newApp = await Application.create({
    ...data,
    userId
  });

  return newApp;
}

export async function getUserApplicationsService(userId) {
  return await Application.findAll({ where: { userId } });
}

export async function getAllApplicationsService() {
  return await Application.findAll({
    include: {
      model: User,
      as: 'user',
      attributes: ['id', 'firstName', 'lastName', 'phone']
    }
  });
}

export async function updateApplicationStatusService(id, status) {
  const app = await Application.findByPk(id);
  if (!app) throw new Error('Ariza topilmadi');

  app.status = status;
  await app.save();
  return app;
}
