import Application from "../models/Application.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

/* ---------------------------------------------------
   FIX __dirname FOR ES MODULES
--------------------------------------------------- */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* ---------------------------------------------------
   CREATE APPLICATION
--------------------------------------------------- */
export const createApplication = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }

    const {
      yourName,
      yourEmail,
      mobileNumber,
      skills,
      experienceYears,
      salaryExpectation,
      jobId,
      jobTitle,
      designation,
      description,
      appliedDate,
    } = req.body;

    const application = new Application({
      yourName,
      yourEmail,
      mobileNumber,
      skills,
      experienceYears,
      salaryExpectation,
      jobId,
      jobTitle,
      designation,
      description,
      appliedDate: appliedDate ? new Date(appliedDate) : new Date(),
      status: "new",

      pdfFile: {
        originalName: req.file.filename,
        contentType: req.file.mimetype,
        size: req.file.size,
      },
    });

    await application.save();

    res.status(201).json({ message: "Application submitted successfully" });
  } catch (err) {
    console.error("createApplication error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

/* ---------------------------------------------------
   GET APPLICATION RESUME (PDF / IMAGE)
--------------------------------------------------- */
export const getApplicationPDF = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application || !application.pdfFile?.originalName) {
      return res.status(404).send("Resume not found");
    }

    const uploadsDir = path.join(__dirname, "..", "uploads");
    const filePath = path.join(uploadsDir, application.pdfFile.originalName);

    if (!fs.existsSync(filePath)) {
      console.error("❌ Resume file missing:", filePath);
      return res.status(404).send("File missing on server");
    }

    res.setHeader("Content-Type", application.pdfFile.contentType);
    res.sendFile(filePath);
  } catch (err) {
    console.error("Resume fetch error:", err);
    res.status(500).send("Server error");
  }
};

/* ---------------------------------------------------
   GET ALL APPLICATIONS (WITHOUT FILE BINARY)
--------------------------------------------------- */
export const getApplications = async (req, res) => {
  try {
    let apps = await Application.find().sort({ createdAt: -1 }).lean();
    apps = apps.map((a) => {
      if (a.pdfFile?.data) delete a.pdfFile.data;
      return a;
    });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/* ---------------------------------------------------
   UPDATE APPLICATION STATUS
--------------------------------------------------- */
export const updateApplicationStatus = async (req, res) => {
  try {
    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json(updated);
  } catch (err) {
    console.error("Status update error:", err);
    res.status(500).json({ message: err.message });
  }
};
