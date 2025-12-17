// import express from "express";
// import multer from "multer";
// import path from "path";
// import fs from "fs";
// import { fileURLToPath } from "url";
// import Gallery from "../models/Gallery.js";

// const router = express.Router();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const GALLERY_DIR = path.join(process.cwd(), "uploads", "gallery");

// // Multer config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, GALLERY_DIR),
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     const name = file.originalname.replace(/\s+/g, "-").replace(ext, "");
//     cb(null, `${Date.now()}-${name}${ext}`);
//   },
// });

// const upload = multer({ storage });

// /* -----------------------------
//     CREATE GALLERY
// ------------------------------ */
// router.post("/", upload.array("files"), async (req, res) => {
//   try {
//     const items = req.files.map((file) => ({
//       url: `/uploads/gallery/${file.filename}`,
//       name: file.originalname,
//       type: file.mimetype.includes("video") ? "video" : "image",
//     }));

//     const gallery = await Gallery.create({
//       title: req.body.title || "",
//       items,
//     });

//     res.json(gallery); // MUST return object
//   } catch (err) {
//     res.status(500).json({ message: "Upload failed" });
//   }
// });

// /* -----------------------------
//     GET ALL GALLERIES
// ------------------------------ */
// router.get("/", async (req, res) => {
//   try {
//     const galleries = await Gallery.find().sort({ createdAt: -1 });

//     res.json(Array.isArray(galleries) ? galleries : []); // ⭐ ALWAYS ARRAY
//   } catch {
//     res.json([]); // ⭐ prevent frontend crash
//   }
// });

// /* -----------------------------
//     DELETE ITEM
// ------------------------------ */
// router.delete("/:galleryId/item/:filename", async (req, res) => {
//   try {
//     const { galleryId, filename } = req.params;

//     const gallery = await Gallery.findById(galleryId);
//     if (!gallery) return res.json({ message: "Gallery not found" });

//     const item = gallery.items.find((i) => i.url.includes(filename));

//     if (!item) return res.json({ message: "Item not found" });

//     // delete file
//     const filePath = path.join(process.cwd(), item.url);
//     if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

//     // remove item
//     gallery.items = gallery.items.filter((i) => !i.url.includes(filename));

//     await gallery.save();

//     res.json(gallery);
//   } catch {
//     res.status(500).json({ message: "Delete failed" });
//   }
// });

// export default router;


import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import Gallery from "../models/Gallery.js";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GALLERY_DIR = path.join(process.cwd(), "uploads", "gallery");

// Ensure directory exists
if (!fs.existsSync(GALLERY_DIR)) {
  fs.mkdirSync(GALLERY_DIR, { recursive: true });
}

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, GALLERY_DIR),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = file.originalname.replace(/\s+/g, "-").replace(ext, "");
    cb(null, `${Date.now()}-${name}${ext}`);
  },
});

const upload = multer({ storage });

/* -----------------------------
    CREATE GALLERY
------------------------------ */
router.post("/", upload.array("files"), async (req, res) => {
  try {
    const items = req.files.map((file) => ({
      url: `/uploads/gallery/${file.filename}`,
      name: file.originalname,
      type: file.mimetype.includes("video") ? "video" : "image",
    }));

    const gallery = await Gallery.create({
      title: req.body.title || "",
      items,
    });

    res.json(gallery);
  } catch (err) {
    console.error("Upload failed:", err);
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
});

/* -----------------------------
    GET ALL GALLERIES
------------------------------ */
router.get("/", async (req, res) => {
  try {
    const galleries = await Gallery.find().sort({ createdAt: -1 });
    res.json(galleries);
  } catch (err) {
    console.error("Get galleries failed:", err);
    res.status(500).json({ message: "Failed to load galleries" });
  }
});

/* -----------------------------
    UPDATE GALLERY (ADD NEW FILES)
------------------------------ */
router.put("/:id", upload.array("files"), async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);
    if (!gallery) {
      return res.status(404).json({ message: "Gallery not found" });
    }

    // Update title if provided
    if (req.body.title !== undefined) {
      gallery.title = req.body.title;
    }

    // Add new files if any
    if (req.files && req.files.length > 0) {
      const newItems = req.files.map((file) => ({
        url: `/uploads/gallery/${file.filename}`,
        name: file.originalname,
        type: file.mimetype.includes("video") ? "video" : "image",
      }));
      gallery.items.push(...newItems);
    }

    await gallery.save();
    res.json(gallery);
  } catch (err) {
    console.error("Update gallery failed:", err);
    res.status(500).json({ message: "Update failed", error: err.message });
  }
});

/* -----------------------------
    DELETE ITEM FROM GALLERY
------------------------------ */
router.delete("/:galleryId/item/:filename", async (req, res) => {
  try {
    const { galleryId, filename } = req.params;

    const gallery = await Gallery.findById(galleryId);
    if (!gallery) {
      return res.status(404).json({ message: "Gallery not found" });
    }

    // Find the item
    const item = gallery.items.find((i) => i.url.includes(filename));
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    // Delete the file from filesystem
    const filePath = path.join(process.cwd(), item.url);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // Remove item from gallery
    gallery.items = gallery.items.filter((i) => !i.url.includes(filename));

    // If gallery becomes empty, delete the entire gallery
    if (gallery.items.length === 0) {
      await Gallery.findByIdAndDelete(galleryId);
      return res.json({ 
        message: "Gallery deleted because it became empty",
        deletedGallery: true 
      });
    }

    await gallery.save();
    res.json(gallery);
  } catch (err) {
    console.error("Delete item failed:", err);
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
});

/* -----------------------------
    DELETE ENTIRE GALLERY
------------------------------ */
router.delete("/:id", async (req, res) => {
  try {
    const gallery = await Gallery.findById(req.params.id);
    if (!gallery) {
      return res.status(404).json({ message: "Gallery not found" });
    }

    // Delete all files from filesystem
    for (const item of gallery.items) {
      const filePath = path.join(process.cwd(), item.url);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    // Delete gallery from database
    await Gallery.findByIdAndDelete(req.params.id);
    
    res.json({ 
      message: "Gallery deleted successfully",
      deletedGallery: true 
    });
  } catch (err) {
    console.error("Delete gallery failed:", err);
    res.status(500).json({ message: "Delete failed", error: err.message });
  }
});

export default router;