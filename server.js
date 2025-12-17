// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import mongoose from "mongoose";
// import path from "path";
// import { fileURLToPath } from "url";
// import fs from "fs";

// // Import routes
// import userRoutes from "./routes/userRoutes.js";
// import quotationRoutes from "./routes/quotationRoutes.js";
// import invoiceRoutes from "./routes/invoiceRoutes.js";
// import printJobRoutes from "./routes/printJobRoutes.js";
// import jobRoutes from "./routes/jobRoutes.js";
// import applicationRoutes from "./routes/applicationRoutes.js";
// import galleryRoutes from "./routes/galleryRoutes.js";  
// import blogRoutes from "./routes/blogRoutes.js";

// dotenv.config();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const app = express();
// const PORT = process.env.PORT || 5000;

// // Upload directories setup
// const UPLOADS_DIR = path.join(process.cwd(), "uploads");
// const RESUMES_DIR = path.join(UPLOADS_DIR, "resumes");
// const GALLERY_DIR = path.join(UPLOADS_DIR, "gallery");

// [UPLOADS_DIR, RESUMES_DIR, GALLERY_DIR].forEach((dir) => {
//   if (!fs.existsSync(dir)) {
//     fs.mkdirSync(dir, { recursive: true });
//     console.log(`📁 Created directory: ${dir}`);
//   }
// });

// // CORS configuration
// app.use(cors({
//   origin: process.env.FRONTEND_URL || "http://localhost:3000",
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"]
// }));

// // Body parser
// app.use(express.json({ limit: "50mb" }));
// app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// // Static files
// app.use("/uploads", express.static(UPLOADS_DIR));

// // Database connection
// const connectDB = async () => {
//   try {
//     const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/printwise";
    
//     console.log("🔄 Connecting to MongoDB...");
//     console.log("Database URI:", mongoURI.replace(/:[^:]*@/, ':****@')); // Hide password
    
//     await mongoose.connect(mongoURI);
    
//     console.log("✅ MongoDB Connected Successfully!");
//     console.log("Database:", mongoose.connection.db.databaseName);
    
//     // Log connection events
//     mongoose.connection.on("error", (err) => {
//       console.error("❌ MongoDB connection error:", err);
//     });
    
//     mongoose.connection.on("disconnected", () => {
//       console.log("⚠️ MongoDB disconnected");
//     });
    
//   } catch (error) {
//     console.error("❌ MongoDB connection failed:", error.message);
//     process.exit(1);
//   }
// };

// // Connect to database
// connectDB();

// // Routes
// app.use("/api/users", userRoutes);
// app.use("/api/quotations", quotationRoutes);
// app.use("/api/invoices", invoiceRoutes);
// app.use("/api/print", printJobRoutes);
// app.use("/api/jobs", jobRoutes);
// app.use("/api/applications", applicationRoutes);
// app.use("/api/gallery", galleryRoutes);
// app.use("/api/blogs", blogRoutes);

// // Health check endpoint
// app.get("/api/health", (req, res) => {
//   res.json({
//     status: "OK",
//     timestamp: new Date().toISOString(),
//     database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
//     uploads: UPLOADS_DIR,
//   });
// });

// // Debug endpoint - Check users in database
// app.get("/api/debug/users", async (req, res) => {
//   try {
//     const User = (await import("./models/User.js")).default;
//     const users = await User.find({}).limit(10);
    
//     const simplifiedUsers = users.map(user => ({
//       name: user.name,
//       role: user.role,
//       access: user.access,
//       hasInvoice: 'invoice' in user.access,
//       hasQuotation: 'quotation' in user.access
//     }));
    
//     res.json({
//       total: await User.countDocuments(),
//       users: simplifiedUsers
//     });
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// });

// // Default route
// app.get("/", (req, res) => {
//   res.json({
//     message: "PrintWise Backend API",
//     version: "1.0.0",
//     endpoints: {
//       users: "/api/users",
//       debug: "/api/debug/users",
//       health: "/api/health"
//     }
//   });
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error("❌ Server error:", err);
//   res.status(500).json({
//     message: "Internal Server Error",
//     error: process.env.NODE_ENV === "development" ? err.message : undefined
//   });
// });

// // 404 handler
// app.use("*", (req, res) => {
//   res.status(404).json({ message: "Route not found" });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log("\n" + "=".repeat(50));
//   console.log(`🚀 Server running on port ${PORT}`);
//   console.log(`🌐 URL: http://localhost:${PORT}`);
//   console.log(`👤 Users API: http://localhost:${PORT}/api/users`);
//   console.log(`🔧 Debug: http://localhost:${PORT}/api/debug/users`);
//   console.log(`💚 Health: http://localhost:${PORT}/api/health`);
//   console.log("=".repeat(50) + "\n");
// });


import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

// Import routes
import userRoutes from "./routes/userRoutes.js";
import quotationRoutes from "./routes/quotationRoutes.js";
import invoiceRoutes from "./routes/invoiceRoutes.js";
import printJobRoutes from "./routes/printJobRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import galleryRoutes from "./routes/galleryRoutes.js";  
import blogRoutes from "./routes/blogRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Upload directories setup
const UPLOADS_DIR = path.join(process.cwd(), "uploads");
const RESUMES_DIR = path.join(UPLOADS_DIR, "resumes");
const GALLERY_DIR = path.join(UPLOADS_DIR, "gallery");

[UPLOADS_DIR, RESUMES_DIR, GALLERY_DIR].forEach((dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`📁 Created directory: ${dir}`);
  }
});

// CORS configuration
// app.use(cors({
//   origin: process.env.FRONTEND_URL || "http://localhost:3000",
//   credentials: true,
//   methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//   allowedHeaders: ["Content-Type", "Authorization"]
// }));


// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL || "http://localhost:3000",
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: [
//       "Content-Type",
//       "Authorization",
//       "Cache-Control",
//     ],
//   })
// );
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
    ],
  })
);

// Body parser
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Static files
app.use("/uploads", express.static(UPLOADS_DIR));

// Database connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || "mongodb://localhost:27017/printwise";
    
    console.log("🔄 Connecting to MongoDB...");
    console.log("Database URI:", mongoURI.replace(/:[^:]*@/, ':****@')); // Hide password
    
    await mongoose.connect(mongoURI);
    
    console.log("✅ MongoDB Connected Successfully!");
    console.log("Database:", mongoose.connection.db.databaseName);
    
    // Log connection events
    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB connection error:", err);
    });
    
    mongoose.connection.on("disconnected", () => {
      console.log("⚠️ MongoDB disconnected");
    });
    
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

// Connect to database
connectDB();

// Routes
app.use("/api/users", userRoutes);
app.use("/api/quotations", quotationRoutes);
app.use("/api/invoices", invoiceRoutes);
app.use("/api/print", printJobRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/blogs", blogRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
    uploads: UPLOADS_DIR,
  });
});

// Debug endpoint - Check users in database
app.get("/api/debug/users", async (req, res) => {
  try {
    const User = (await import("./models/User.js")).default;
    const users = await User.find({}).limit(10);
    
    const simplifiedUsers = users.map(user => ({
      name: user.name,
      role: user.role,
      access: user.access,
      hasInvoice: 'invoice' in user.access,
      hasQuotation: 'quotation' in user.access
    }));
    
    res.json({
      total: await User.countDocuments(),
      users: simplifiedUsers
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Default route
app.get("/", (req, res) => {
  res.json({
    message: "PrintWise Backend API",
    version: "1.0.0",
    endpoints: {
      users: "/api/users",
      debug: "/api/debug/users",
      health: "/api/health"
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("❌ Server error:", err);
  res.status(500).json({
    message: "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined
  });
});

// 404 handler
app.use("*", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});