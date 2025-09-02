import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { pool } from "../config/db.js";

const router = Router();

// ------------------- Ensure upload folder exists -------------------
const uploadRoot = path.join(process.cwd(), "uploads");
const imagesDir = path.join(uploadRoot, "schoolImages");
if (!fs.existsSync(uploadRoot)) fs.mkdirSync(uploadRoot);
if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir);

// ------------------- Multer config -------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, imagesDir),
  filename: (req, file, cb) => {
    const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, unique + ext);
  },
});

function fileFilter(req, file, cb) {
  const allowed = ["image/jpeg", "image/png", "image/webp"];
  if (allowed.includes(file.mimetype)) cb(null, true);
  else cb(new Error("Only JPG/PNG/WEBP allowed"));
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // max 5 MB
});

// ------------------- Regex -------------------
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ------------------- Routes -------------------

// CREATE school
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;

    if (!name || !address || !city || !state || !contact || !email_id) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "All fields are required" });
    }
    if (!emailRegex.test(email_id)) {
      if (req.file) fs.unlinkSync(req.file.path);
      return res.status(400).json({ message: "Invalid email format" });
    }

    const imageFilename = req.file ? req.file.filename : null;

    const [result] = await pool.query(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, imageFilename, email_id]
    );

    res.status(201).json({ id: result.insertId, message: "School added successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// READ schools
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT id, name, address, city, state, contact, email_id, image FROM schools ORDER BY id DESC"
    );

    const baseUrl = `${req.protocol}://${req.get("host")}`;
    const mapped = rows.map((r) => ({
      ...r,
      imageUrl: r.image ? `${baseUrl}/schoolImages/${r.image}` : null,
    }));

    res.json(mapped);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// UPDATE school
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { id } = req.params;
    const { name, address, city, state, contact, email_id } = req.body;

    const [rows] = await pool.query("SELECT * FROM schools WHERE id = ?", [id]);
    if (rows.length === 0) return res.status(404).json({ message: "School not found" });

    const oldSchool = rows[0];
    let newImage = oldSchool.image;

    if (req.file) {
      // delete old image
      if (oldSchool.image) {
        const oldPath = path.join(imagesDir, oldSchool.image);
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      }
      newImage = req.file.filename;
    }

    await pool.query(
      "UPDATE schools SET name=?, address=?, city=?, state=?, contact=?, email_id=?, image=? WHERE id=?",
      [
        name || oldSchool.name,
        address || oldSchool.address,
        city || oldSchool.city,
        state || oldSchool.state,
        contact || oldSchool.contact,
        email_id || oldSchool.email_id,
        newImage,
        id,
      ]
    );

    res.json({ message: "School updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE school
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query("SELECT image FROM schools WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "School not found" });
    }

    const image = rows[0].image;
    if (image) {
      const imagePath = path.join(imagesDir, image);
      if (fs.existsSync(imagePath)) fs.unlinkSync(imagePath);
    }

    await pool.query("DELETE FROM schools WHERE id = ?", [id]);

    res.json({ message: "School removed successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
