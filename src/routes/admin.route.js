// import { Router } from 'express';
// import adminController from '../controllers/admin.controller.js';
// import { authenticate } from '../middlewares/auth.middleware.js';
// import checkRole from '../middlewares/checkRole.middleware.js';

// const adminRouter = Router();

// adminRouter.use(authenticate, checkRole('admin'));

// adminRouter.get('/admin/users', adminController.getUsers);
// adminRouter.get('/admin/applications', adminController.getApplications);
// adminRouter.patch('/admin/applications/:id', adminController.updateApplicationStatus);

// export default adminRouter;



import { Router } from 'express';
import adminController from '../controllers/admin.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import checkRole from '../middlewares/checkRole.middleware.js';

const adminRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Admin
 *   description: Admin panel uchun endpointlar
 */

adminRouter.use(authenticate, checkRole('admin'));

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Barcha foydalanuvchilar ro'yxatini olish
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Foydalanuvchilar ro'yxati muvaffaqiyatli olindi
 */
adminRouter.get('/admin/users', adminController.getUsers);

/**
 * @swagger
 * /api/admin/applications:
 *   get:
 *     summary: Barcha arizalar ro'yxatini olish
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Arizalar ro'yxati muvaffaqiyatli olindi
 */
adminRouter.get('/admin/applications', adminController.getApplications);

/**
 * @swagger
 * /api/admin/applications/{id}:
 *   patch:
 *     summary: Arizaning statusini yangilash
 *     tags: [Admin]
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
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [pending, approved, rejected]
 *     responses:
 *       200:
 *         description: Ariza holati muvaffaqiyatli yangilandi
 *       404:
 *         description: Ariza topilmadi
 */
adminRouter.patch('/admin/applications/:id', adminController.updateApplicationStatus);

export default adminRouter;
