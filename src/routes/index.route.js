// import adminRouter from "./admin.route.js";
// import applicationRouter from "./application.route.js";
// import authRouter from "./auth.route.js";
// import resultRouter from "./result.route.js";
// import testRouter from "./test.route.js";

// const indexRoutes = () => [authRouter, applicationRouter,testRouter,adminRouter,resultRouter];
// export default indexRoutes;



import { Router } from "express";

import authRouter from "./auth.route.js";
import applicationRouter from "./application.route.js";
import testRouter from "./test.route.js";
import adminRouter from "./admin.route.js";
import resultRouter from "./result.route.js";

const router = Router();

// Har bir router aniq prefiks bilan biriktirilgan
router.use("/api", authRouter);          // /api/auth/*
router.use("/api", applicationRouter);   // /api/applications/*
router.use("/api", testRouter);          // /api/tests/*
router.use("/api", adminRouter);         // /api/admin/*
router.use("/api", resultRouter);        // /api/results/*

export default router;
