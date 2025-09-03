// import { Router } from "express";
// import authController from "../controllers/auth.controller.js";
// import { authenticate } from "../middlewares/auth.middleware.js";
// import { validate } from "../middlewares/validate.js";
// import { loginSchema, registerSchema } from "../validations/auth.validation.js";

// const authRouter = Router();
// authRouter.post(
//   "/auth/register",
//   validate(registerSchema),
//   authController.register
// );
// authRouter.post("/auth/login", validate(loginSchema), authController.login);
// authRouter.get("/auth/me", authenticate, authController.getMe);
// export default authRouter;


import { Router } from "express";
import authController from "../controllers/auth.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { validate } from "../middlewares/validate.js";
import { loginSchema, registerSchema } from "../validations/auth.validation.js";

const authRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Foydalanuvchini ro'yxatdan o'tkazish va tizimga kirish
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Foydalanuvchini ro'yxatdan o'tkazish
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - email
 *               - password
 *               - age
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: Ali
 *               lastName:
 *                 type: string
 *                 example: Valiyev
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ali@example.com
 *               password:
 *                 type: string
 *                 example: StrongP@ssw0rd
 *               age:
 *                 type: integer
 *                 example: 25
 *     responses:
 *       201:
 *         description: Foydalanuvchi muvaffaqiyatli ro'yxatdan o'tdi
 */
authRouter.post(
  "/auth/register",
  validate(registerSchema),
  authController.register
);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Foydalanuvchini tizimga kiritish (login)
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: ali@example.com
 *               password:
 *                 type: string
 *                 example: StrongP@ssw0rd
 *     responses:
 *       200:
 *         description: Kirish muvaffaqiyatli, JWT token qaytariladi
 */
authRouter.post(
  "/auth/login",
  validate(loginSchema),
  authController.login
);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     summary: Login qilingan foydalanuvchi ma'lumotlarini olish
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Foydalanuvchi ma'lumotlari qaytarildi
 */
authRouter.get("/auth/me", authenticate, authController.getMe);

export default authRouter;



