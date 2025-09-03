// import { Router } from 'express';
// import testController from '../controllers/test.controller.js';
// import { authenticate } from '../middlewares/auth.middleware.js';

// const testRouter = Router();

// testRouter.post('/tests/create', authenticate, testController.createQuestion);  // faqat adminlarga ruxsat bersa ham bo‘ladi
// testRouter.get('/tests', authenticate, testController.getQuestions);
// testRouter.post('/tests/submit', authenticate, testController.submitAnswers);

// export default testRouter;



import { Router } from 'express';
import testController from '../controllers/test.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const testRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Test
 *   description: Test savollari va javoblar bilan ishlash
 */

/**
 * @swagger
 * /api/tests/create:
 *   post:
 *     summary: Yangi test savolini yaratish (faqat admin)
 *     tags: [Test]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - question
 *               - options
 *               - correctAnswer
 *             properties:
 *               question:
 *                 type: string
 *                 example: "Yashil chiroq yoqilganda nima qilish kerak?"
 *               options:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["To‘xtash", "Harakatni davom ettirish", "Orqaga qaytish"]
 *               correctAnswer:
 *                 type: string
 *                 example: "Harakatni davom ettirish"
 *     responses:
 *       201:
 *         description: Test savoli muvaffaqiyatli yaratildi
 */
testRouter.post('/tests/create', authenticate, testController.createQuestion);

/**
 * @swagger
 * /api/tests:
 *   get:
 *     summary: Barcha test savollarini olish
 *     tags: [Test]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Test savollari muvaffaqiyatli qaytarildi
 */
testRouter.get('/tests', authenticate, testController.getQuestions);

/**
 * @swagger
 * /api/tests/submit:
 *   post:
 *     summary: Testga javoblarni yuborish
 *     tags: [Test]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - answers
 *             properties:
 *               answers:
 *                 type: array
 *                 items:
 *                   type: object
 *                   required:
 *                     - questionId
 *                     - selectedAnswer
 *                   properties:
 *                     questionId:
 *                       type: string
 *                       example: "64f7f8c3a1b2c9e7b00123aa"
 *                     selectedAnswer:
 *                       type: string
 *                       example: "To‘xtash"
 *     responses:
 *       200:
 *         description: Natija hisoblab qaytarildi
 */
testRouter.post('/tests/submit', authenticate, testController.submitAnswers);

export default testRouter;
