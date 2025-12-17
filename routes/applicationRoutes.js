import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

import {
  createApplication,
  getApplications,
  getApplicationPDF,
  updateApplicationStatus,
  debugFile
} from "../controllers/applicationController.js";

const router = express.Router();

/* Upload folder */
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

/* Multer storage */
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOADS_DIR),
  filename: (req, file, cb) =>
    cb(
      null,
      `resume-${Date.now()}-${Math.round(Math.random() * 1e6)}${path.extname(
        file.originalname
      )}`
    ),
});

/* File filter */
const fileFilter = (req, file, cb) => {
  const allowed = [
    "application/pdf",
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif"
  ];
  allowed.includes(file.mimetype)
    ? cb(null, true)
    : cb(new Error("Invalid file type"), false);
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});

/* Routes */
router.post("/", upload.single("resume"), createApplication);
router.get("/", getApplications);
router.get("/resume/:id", getApplicationPDF);
router.put("/:id", updateApplicationStatus);
router.get("/debug/:id", debugFile); // Add debug route


export default router;