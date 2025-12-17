// import express from "express";
// import multer from "multer";
// import Blog from "../models/Blog.js";

// const router = express.Router();
// const upload = multer({ dest: "uploads/" });

// // CREATE BLOG
// router.post("/", upload.single("image"), async (req, res) => {
//   try {
//     const blog = await Blog.create({
//       title: req.body.title,
//       content: req.body.content,
//       image: `/uploads/${req.file.filename}`,
//     });

//     res.json(blog);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // GET ALL BLOGS
// router.get("/", async (req, res) => {
//   const blogs = await Blog.find().sort({ createdAt: -1 });
//   res.json(blogs);
// });

// // GET SINGLE BLOG
// router.get("/:id", async (req, res) => {
//   const blog = await Blog.findById(req.params.id);
//   res.json(blog);
// });

// // UPDATE BLOG
// router.put("/:id", upload.single("image"), async (req, res) => {
//   try {
//     const updateData = {
//       title: req.body.title,
//       content: req.body.content,
//     };

//     if (req.file) {
//       updateData.image = `/uploads/${req.file.filename}`;
//     }

//     const blog = await Blog.findByIdAndUpdate(req.params.id, updateData, {
//       new: true,
//     });

//     res.json(blog);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // DELETE BLOG
// router.delete("/:id", async (req, res) => {
//   await Blog.findByIdAndDelete(req.params.id);
//   res.json({ message: "Blog deleted" });
// });

// export default router;


import express from "express";
import multer from "multer";
import Blog from "../models/Blog.js";
import path from "path";
import fs from "fs";

const router = express.Router();

// === Ensure /uploads/blogs exists ===
const BLOGS_DIR = path.join(process.cwd(), "uploads/blogs");
if (!fs.existsSync(BLOGS_DIR)) {
  fs.mkdirSync(BLOGS_DIR, { recursive: true });
}

// === Multer Storage ===
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, BLOGS_DIR);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + "-" + Math.round(Math.random() * 1e9) + ext);
  },
});

const upload = multer({ storage });

// -------------------------
// CREATE BLOG
// -------------------------
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const blog = await Blog.create({
      title: req.body.title,
      content: req.body.content,
      image: `/uploads/blogs/${req.file.filename}`,
    });

    res.json(blog);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------------
// GET ALL BLOGS
// -------------------------
router.get("/", async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
});

// -------------------------
// GET SINGLE BLOG
// -------------------------
router.get("/:id", async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  res.json(blog);
});

// -------------------------
// UPDATE BLOG
// -------------------------
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const updateData = {
      title: req.body.title,
      content: req.body.content,
    };

    if (req.file) {
      updateData.image = `/uploads/blogs/${req.file.filename}`;
    }

    const updated = await Blog.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------------
// DELETE BLOG
// -------------------------
router.delete("/:id", async (req, res) => {
  await Blog.findByIdAndDelete(req.params.id);
  res.json({ message: "Blog deleted" });
});

export default router;
