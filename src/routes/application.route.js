// import { Router } from 'express';
// import { authenticate } from '../middlewares/auth.middleware.js';
// import appController from '../controllers/application.controller.js';

// const applicationRouter = Router();

// // Foydalanuvchi uchun
// applicationRouter.post('/applications', authenticate, appController.createApplication);
// applicationRouter.get('/applications/my', authenticate, appController.getMyApplications);

// // Admin uchun
// applicationRouter.get('/applications', authenticate, appController.getAllApplications);
// applicationRouter.patch('/applications/:id/status', authenticate, appController.updateApplicationStatus);

// export default applicationRouter;



import { Router } from 'express';
import { authenticate } from '../middlewares/auth.middleware.js';
import appController from '../controllers/application.controller.js';

const applicationRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Application
 *   description: Haydovchilik guvohnomasiga arizalar bilan ishlash
 */

/**
 * @swagger
 * /api/applications:
 *   post:
 *     summary: Yangi ariza yuborish (faqat foydalanuvchi)
 *     tags: [Application]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - region
 *               - examDate
 *             properties:
 *               region:
 *                 type: string
 *                 example: Toshkent
 *               examDate:
 *                 type: string
 *                 format: date
 *                 example: 2025-09-10
 *     responses:
 *       201:
 *         description: Ariza muvaffaqiyatli yuborildi
 */
applicationRouter.post('/applications', authenticate, appController.createApplication);

/**
 * @swagger
 * /api/applications/my:
 *   get:
 *     summary: Foydalanuvchining barcha arizalarini olish
 *     tags: [Application]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Foydalanuvchining arizalari ro'yxati
 */
applicationRouter.get('/applications/my', authenticate, appController.getMyApplications);

/**
 * @swagger
 * /api/applications:
 *   get:
 *     summary: Barcha arizalarni olish (Admin uchun)
 *     tags: [Application]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Barcha arizalar muvaffaqiyatli olindi
 */
applicationRouter.get('/applications', authenticate, appController.getAllApplications);

/**
 * @swagger
 * /api/applications/{id}/status:
 *   patch:
 *     summary: Ariza holatini yangilash (Admin uchun)
 *     tags: [Application]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Arizaning ID raqami
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, approved, rejected]
 *                 example: approved
 *     responses:
 *       200:
 *         description: Ariza holati yangilandi
 *       404:
 *         description: Ariza topilmadi
 */
applicationRouter.patch('/applications/:id/status', authenticate, appController.updateApplicationStatus);

export default applicationRouter;
