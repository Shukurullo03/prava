import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { sequelize } from "./config/database.js";
import router from "./routes/index.route.js"; // indexRoutes emas, `router` deb nomlaganingga moslashtirildi
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Swagger UI
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Bosh sahifa
app.get("/", (req, res) => {
  res.send("✅ Prava olish onlayn platformasi ishga tushdi!");
});

// Routes
app.use(router);

// Server ishga tushirish
async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("📦 Database connected successfully");

    await sequelize.sync({ alter: true });

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📄 Swagger docs: http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error("❌ Database connection error:", error);
  }
}

startServer();
