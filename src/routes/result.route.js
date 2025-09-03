// import { Router } from 'express';
// import resultController from '../controllers/result.controller.js';
// import authMiddleware from '../middlewares/auth.middleware.js';

// const resultRouter = Router();

// resultRouter.post('/results', authMiddleware, resultController.save);
// resultRouter.get('/results/me', authMiddleware, resultController.getMine);
// resultRouter.get('/results/statistics', authMiddleware, resultController.statistics);

// export default resultRouter;



import { Router } from 'express';
import resultController from '../controllers/result.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';

const resultRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Result
 *   description: Test natijalari bilan ishlash
 */

/**
 * @swagger
 * /api/results:
 *   post:
 *     summary: Foydalanuvchining test natijasini saqlash
 *     tags: [Result]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - score
 *               - total
 *               - subject
 *             properties:
 *               score:
 *                 type: number
 *                 example: 18
 *               total:
 *                 type: number
 *                 example: 20
 *               subject:
 *                 type: string
 *                 example: "Yo‘l harakati qoidalari"
 *     responses:
 *       201:
 *         description: Natija muvaffaqiyatli saqlandi
 */
resultRouter.post('/results', authMiddleware, resultController.save);

/**
 * @swagger
 * /api/results/me:
 *   get:
 *     summary: Foydalanuvchining barcha test natijalarini olish
 *     tags: [Result]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Foydalanuvchining natijalari muvaffaqiyatli olindi
 */
resultRouter.get('/results/me', authMiddleware, resultController.getMine);

/**
 * @swagger
 * /api/results/statistics:
 *   get:
 *     summary: Foydalanuvchining test statistikasi (umumiy)
 *     tags: [Result]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Statistik ma'lumotlar muvaffaqiyatli qaytarildi
 */
resultRouter.get('/results/statistics', authMiddleware, resultController.statistics);

export default resultRouter;
