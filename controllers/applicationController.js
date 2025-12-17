import Application from "../models/Application.js";
import fs from "fs";

/* ---------------------------------------------------
   CREATE APPLICATION
--------------------------------------------------- */
export const createApplication = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Resume file is required" });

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
      appliedDate
    } = req.body;

    // read uploaded file
    const fileBuffer = fs.readFileSync(req.file.path);
    fs.unlinkSync(req.file.path);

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
        data: fileBuffer,
        contentType: req.file.mimetype,
        originalName: req.file.originalname,
        size: req.file.size
      }
    });

    await application.save();
    const out = application.toObject();
    delete out.pdfFile.data;

    res.status(201).json(out);

  } catch (err) {
    console.error("createApplication error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};


/* ---------------------------------------------------
   GET APPLICATION PDF / IMAGE  (INLINE VIEW)
--------------------------------------------------- */
export const getApplicationPDF = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application || !application.pdfFile?.data) {
      return res.status(404).send("File not found");
    }

    const fileData = application.pdfFile;

    // Set proper headers
    res.setHeader("Content-Type", fileData.contentType);
    res.setHeader("Content-Disposition", `inline; filename="${fileData.originalName}"`);
    res.setHeader("Cache-Control", "public, max-age=86400");

    res.send(fileData.data);

  } catch (err) {
    console.error("getApplicationPDF error:", err);
    res.status(500).send("Server error");
  }
};


/* ---------------------------------------------------
   GET ALL APPLICATIONS  (NO PDF BINARY)
--------------------------------------------------- */
export const getApplications = async (req, res) => {
  try {
    let apps = await Application.find().sort({ createdAt: -1 }).lean();
    apps = apps.map(a => {
      if (a.pdfFile) delete a.pdfFile.data;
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

    if (!updated) return res.status(404).json({ message: "Application not found" });

    const out = updated.toObject();
    if (out.pdfFile) delete out.pdfFile.data;

    res.json(out);

  } catch (err) {
    console.error("updateApplicationStatus error:", err);
    res.status(500).json({ message: err.message });
  }
};


/* ---------------------------------------------------
   DEBUG: Check file type and signature
--------------------------------------------------- */
export const debugFile = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application || !application.pdfFile?.data) {
      return res.status(404).json({ message: "File not found" });
    }

    const fileData = application.pdfFile;
    const buffer = fileData.data;
    
    // Get file signature (first 4 bytes)
    const signature = buffer.slice(0, 4).toString('hex').toUpperCase();
    
    // Common file signatures
    const signatures = {
      '89504E47': { type: 'PNG', mime: 'image/png' },
      'FFD8FF': { type: 'JPEG', mime: 'image/jpeg' },
      '25504446': { type: 'PDF', mime: 'application/pdf' },
      '47494638': { type: 'GIF', mime: 'image/gif' },
      '49492A00': { type: 'TIFF', mime: 'image/tiff' },
      '4D4D002A': { type: 'TIFF', mime: 'image/tiff' },
      '504B0304': { type: 'ZIP/DOCX', mime: 'application/zip' },
      'D0CF11E0': { type: 'DOC/XLS', mime: 'application/msword' }
    };

    let detectedType = 'Unknown';
    let detectedMime = 'application/octet-stream';
    
    for (const [sig, info] of Object.entries(signatures)) {
      if (signature.startsWith(sig)) {
        detectedType = info.type;
        detectedMime = info.mime;
        break;
      }
    }

    // Check if content looks like text
    const first100Bytes = buffer.slice(0, 100).toString('ascii');
    const isLikelyText = /^[A-Za-z0-9\s\r\n\t\-\=\+\_\*\.\,\;\:\!\@\#\$\%\^\&\(\)\[\]\{\}\<\>\?\/\\\|'"`~]*$/.test(first100Bytes);

    res.json({
      storedContentType: fileData.contentType,
      storedOriginalName: fileData.originalName,
      fileSize: fileData.size,
      hexSignature: signature,
      detectedFileType: detectedType,
      detectedMimeType: detectedMime,
      first100Bytes: first100Bytes,
      isLikelyText: isLikelyText,
      signatureMatch: detectedType !== 'Unknown',
      mismatch: fileData.contentType !== detectedMime
    });

  } catch (err) {
    console.error("debugFile error:", err);
    res.status(500).json({ message: err.message });
  }
};