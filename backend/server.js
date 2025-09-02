import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import schoolsRouter from "./routes/schools.js";

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN?.split(",") || "*",
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve images
const imagesPath = path.join(process.cwd(), "uploads", "schoolImages");
app.use("/schoolImages", express.static(imagesPath));

// routes
app.use("/api/schools", schoolsRouter);

// health check
app.get("/health", (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`🚀 API running on http://localhost:${port}`));
