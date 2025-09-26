import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// ==== Routes ====
import authRoutes from "./src/routes/auth.js";
import taskRoutes from "./src/routes/task.js";
import scheduleRoutes from "./src/routes/schedule.js";
import activityRoutes from "./src/routes/Reports.js";
import profileRoutes from "./src/routes/profile.js";
import docsRoutes from "./src/routes/docs.js";
import teamRoutes from "./src/routes/Team.js";
import chatRoutes from "./src/routes/chat.js"; 
dotenv.config();

const app = express();

// ==== Middleware global ====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==== Static files (uploads) ====
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ==== Routes ====
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/schedules", scheduleRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/docs", docsRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/chat", chatRoutes); // ✅ Chat route

// ==== Error handler (opsional) ====
app.use((err, req, res, next) => {
  console.error("❌ Error:", err.stack);
  res.status(500).json({ message: "Something broke!", error: err.message });
});

// ==== Start server ====
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
});
