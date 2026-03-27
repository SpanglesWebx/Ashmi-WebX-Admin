import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";

import {
  createApplication,
  getApplications,
  getApplicationPDF,
  updateApplicationStatus,
} from "../controllers/applicationController.js";

const router = express.Router();

/* ---------------------------------------------------
   UPLOADS DIRECTORY
--------------------------------------------------- */
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

/* ---------------------------------------------------
   MULTER CONFIG
--------------------------------------------------- */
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

const fileFilter = (req, file, cb) => {
  const allowed = [
    "application/pdf",
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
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

/* ---------------------------------------------------
   ROUTES
--------------------------------------------------- */
router.post("/", upload.single("resume"), createApplication);
router.get("/", getApplications);
router.get("/resume/:id", getApplicationPDF);
router.put("/:id", updateApplicationStatus);

export default router;
