
// import User from "../models/User.js";

// /* ================= GET ALL USERS ================= */
// export const getUsers = async (req, res) => {
//   try {
//     const users = await User.find().sort({ createdAt: -1 });
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to load users" });
//   }
// };

// /* ================= CREATE USER ================= */
// export const createUser = async (req, res) => {
//   try {
//     const { name, phone, username, password, role, access } = req.body;

//     // ✅ basic validation
//     if (!name || !phone || !username || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     // ✅ CHECK DUPLICATE USERNAME
//     const existingUser = await User.findOne({ username });

//     if (existingUser) {
//       return res
//         .status(409)
//         .json({ message: "Username already exists" });
//     }

//     // ✅ CREATE USER
//     const user = await User.create({
//       name,
//       phone,
//       username,
//       password,
//       role,
//       access: {
//         job: !!access?.job,
//         blogs: !!access?.blogs,
//         gallery: !!access?.gallery,
//         applicants: !!access?.applicants,
//         invoice: !!access?.invoice,
//         quotation: !!access?.quotation,
//       },
//     });

//     res.status(201).json(user);

//   } catch (err) {
//     console.error("CREATE USER ERROR:", err);
//     res.status(500).json({
//       message: "Server error while creating user",
//     });
//   }
// };

// /* ================= DELETE USER ================= */
// export const deleteUser = async (req, res) => {
//   try {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ message: "Delete failed" });
//   }
// };




// // controllers/userController.js
// import User from "../models/User.js";
// import nodemailer from "nodemailer";

// /* ================= GET ALL USERS ================= */
// export const getUsers = async (req, res) => {
//   try {
//     const users = await User.find().sort({ createdAt: -1 });
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ message: "Failed to load users" });
//   }
// };

// /* ================= CREATE USER ================= */
// export const createUser = async (req, res) => {
//   try {
//     const { name, phone, username, password, role, access } = req.body;

//     if (!name || !phone || !username || !password) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     // ✅ check duplicate username
//     const existingUser = await User.findOne({ username });

//     if (existingUser) {
//       return res.status(409).json({ message: "Username already exists" });
//     }

//     // ✅ create user
//     const user = await User.create({
//       name,
//       phone,
//       username,
//       password,
//       role,
//       access: {
//         job: !!access?.job,
//         blogs: !!access?.blogs,
//         gallery: !!access?.gallery,
//         applicants: !!access?.applicants,
//         invoice: !!access?.invoice,
//         quotation: !!access?.quotation,
//       },
//     });

//     res.status(201).json(user);
//   } catch (err) {
//     console.error("CREATE USER ERROR:", err);

//     if (err.code === 11000) {
//       return res.status(409).json({ message: "Username already exists" });
//     }

//     res.status(500).json({
//       message: "Server error while creating user",
//     });
//   }
// };

// /* ================= DELETE USER ================= */
// export const deleteUser = async (req, res) => {
//   try {
//     await User.findByIdAndDelete(req.params.id);
//     res.json({ success: true });
//   } catch (err) {
//     res.status(500).json({ message: "Delete failed" });
//   }
// };

// /* ================= FORGOT PASSWORD (Webx Admin) ================= */

// /* Helper: create nodemailer transporter */
// const createTransporter = () => {
//   const { EMAIL_USER, EMAIL_PASS } = process.env;

//   if (!EMAIL_USER || !EMAIL_PASS) {
//     throw new Error("EMAIL_USER or EMAIL_PASS not set in .env");
//   }

//   return nodemailer.createTransport({
//     service: "gmail", // or your SMTP service
//     auth: {
//       user: EMAIL_USER,
//       pass: EMAIL_PASS,
//     },
//   });
// };

// /* POST /api/users/forgot-password/send-otp */
// export const sendAdminOtp = async (req, res) => {
//   try {
//     const { email } = req.body;

//     if (!email) {
//       return res.status(400).json({ message: "Email is required" });
//     }

//     // Only for Webx Admin
//     const adminUser = await User.findOne({ username: "Webx Admin" });

//     if (!adminUser) {
//       return res.status(404).json({ message: "Admin user not found" });
//     }

//     // Allowed email from backend config
//     const allowedEmail = process.env.ADMIN_EMAIL || adminUser.email;

//     if (!allowedEmail) {
//       return res.status(500).json({
//         message: "Admin email not configured in backend",
//       });
//     }

//     if (email !== allowedEmail) {
//       return res.status(400).json({
//         message: "Email does not match admin email",
//       });
//     }

//     // Generate 6-digit OTP
//     const otp = Math.floor(100000 + Math.random() * 900000).toString();

//     // Save OTP & expiry (10 minutes)
//     adminUser.resetOtp = otp;
//     adminUser.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
//     await adminUser.save();

//     // Send OTP email
//     const transporter = createTransporter();

//     await transporter.sendMail({
//       from: `"WebX Admin" <${process.env.EMAIL_USER}>`,
//       to: email,
//       subject: "WebX Admin Password Reset OTP",
//       text: `Your WebX Admin password reset OTP is: ${otp}. It is valid for 10 minutes.`,
//       html: `<p>Your WebX Admin password reset OTP is:</p>
//              <h2>${otp}</h2>
//              <p>This OTP is valid for 10 minutes.</p>`,
//     });

//     res.json({ message: "OTP sent successfully" });
//   } catch (err) {
//     console.error("SEND OTP ERROR:", err);
//     res.status(500).json({ message: "Failed to send OTP" });
//   }
// };

// /* POST /api/users/forgot-password/reset */
// export const resetAdminPassword = async (req, res) => {
//   try {
//     const { email, otp, newPassword } = req.body;

//     if (!email || !otp || !newPassword) {
//       return res
//         .status(400)
//         .json({ message: "Email, OTP and new password are required" });
//     }

//     const adminUser = await User.findOne({ username: "Webx Admin" });

//     if (!adminUser) {
//       return res.status(404).json({ message: "Admin user not found" });
//     }

//     const allowedEmail = process.env.ADMIN_EMAIL || adminUser.email;

//     if (!allowedEmail || email !== allowedEmail) {
//       return res.status(400).json({
//         message: "Email does not match admin email",
//       });
//     }

//     if (!adminUser.resetOtp || !adminUser.resetOtpExpires) {
//       return res.status(400).json({
//         message: "No OTP generated. Please request a new OTP.",
//       });
//     }

//     const now = new Date();

//     if (now > adminUser.resetOtpExpires) {
//       return res.status(400).json({
//         message: "OTP expired. Please request a new OTP.",
//       });
//     }

//     if (otp !== adminUser.resetOtp) {
//       return res.status(400).json({
//         message: "Invalid OTP",
//       });
//     }

//     // ✅ Update password & clear OTP fields
//     adminUser.password = newPassword;
//     adminUser.resetOtp = undefined;
//     adminUser.resetOtpExpires = undefined;

//     await adminUser.save();

//     res.json({ message: "Password updated successfully" });
//   } catch (err) {
//     console.error("RESET PASSWORD ERROR:", err);
//     res.status(500).json({ message: "Failed to reset password" });
//   }
// };







// controllers/userController.js
import User from "../models/User.js";
import nodemailer from "nodemailer";

/* ================= GET ALL USERS ================= */
export const getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Failed to load users" });
  }
};

/* ================= CREATE USER ================= */
export const createUser = async (req, res) => {
  try {
    const { name, phone, username, password, role, access } = req.body;

    if (!name || !phone || !username || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // ✅ check duplicate username
    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(409).json({ message: "Username already exists" });
    }

    // ✅ create user
    const user = await User.create({
      name,
      phone,
      username,
      password,
      role,
      access: {
        job: !!access?.job,
        blogs: !!access?.blogs,
        gallery: !!access?.gallery,
        applicants: !!access?.applicants,
        invoice: !!access?.invoice,
        quotation: !!access?.quotation,
      },
    });

    res.status(201).json(user);
  } catch (err) {
    console.error("CREATE USER ERROR:", err);

    if (err.code === 11000) {
      return res.status(409).json({ message: "Username already exists" });
    }

    res.status(500).json({
      message: "Server error while creating user",
    });
  }
};

/* ================= DELETE USER ================= */
export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: "Delete failed" });
  }
};

/* ================= FORGOT PASSWORD (Webx Admin) ================= */

/* Helper: create nodemailer transporter */
const createTransporter = () => {
  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("EMAIL_USER or EMAIL_PASS not set in .env");
  }

  return nodemailer.createTransport({
    service: "gmail", // or your SMTP service
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS,
    },
  });
};

/* POST /api/users/forgot-password/send-otp */
export const sendAdminOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Only for Webx Admin
    const adminUser = await User.findOne({ username: "Webx Admin" });

    if (!adminUser) {
      return res.status(404).json({ message: "Admin user not found" });
    }

    // Allowed email from backend config
    const allowedEmail = process.env.ADMIN_EMAIL || adminUser.email;

    if (!allowedEmail) {
      return res.status(500).json({
        message: "Admin email not configured in backend",
      });
    }

    if (email !== allowedEmail) {
      return res.status(400).json({
        message: "Email does not match admin email",
      });
    }

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP & expiry (10 minutes)
    adminUser.resetOtp = otp;
    adminUser.resetOtpExpires = new Date(Date.now() + 10 * 60 * 1000);
    await adminUser.save();

    // Send OTP email
    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"WebX Admin" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "WebX Admin Password Reset OTP",
      text: `Your WebX Admin password reset OTP is: ${otp}. It is valid for 10 minutes.`,
      html: `<p>Your WebX Admin password reset OTP is:</p>
             <h2>${otp}</h2>
             <p>This OTP is valid for 10 minutes.</p>`,
    });

    res.json({ message: "OTP sent successfully" });
  } catch (err) {
    console.error("SEND OTP ERROR:", err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
};

// export const verifyAdminOtp = async (req, res) => {
//   try {
//     const { otp } = req.body;

//     const admin = await User.findOne({ username: "Webx Admin" });
//     if (!admin) {
//       return res.status(404).json({ message: "Admin not found" });
//     }

//     if (
//       !admin.resetOtp ||
//       admin.resetOtp !== otp ||
//       Date.now() > admin.resetOtpExpires
//     ) {
//       return res.status(400).json({ message: "Invalid or expired OTP" });
//     }

//     // ✅ MARK OTP AS VERIFIED
//     admin.isOtpVerified = true;
//     await admin.save();

//     res.json({ message: "OTP verified successfully" });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "OTP verification failed" });
//   }
// };

export const verifyAdminOtp = async (req, res) => {
  try {
    const { otp } = req.body;

    const admin = await User.findOne({ username: "Webx Admin" });
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    if (!admin.resetOtp) {
      return res.status(400).json({ message: "OTP not generated" });
    }

    if (
      admin.resetOtp !== otp ||
      Date.now() > admin.resetOtpExpires
    ) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // ✅ THIS LINE IS THE KEY
    admin.isOtpVerified = true;
    await admin.save();

    res.json({ message: "OTP verified successfully" });
  } catch (err) {
    console.error("VERIFY OTP ERROR", err);
    res.status(500).json({ message: "OTP verification failed" });
  }
};

export const resetAdminPassword = async (req, res) => {
  try {
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({ message: "New password required" });
    }

    const admin = await User.findOne({ username: "Webx Admin" });
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    // ✅ THIS IS WHERE YOUR 400 IS COMING FROM
    if (admin.isOtpVerified !== true) {
      return res.status(400).json({ message: "OTP not verified" });
    }

    admin.password = newPassword;
    admin.resetOtp = null;
    admin.resetOtpExpires = null;
    admin.isOtpVerified = false;

    await admin.save();

    res.json({ message: "Password reset successfully" });
  } catch (err) {
    console.error("RESET ERROR", err);
    res.status(500).json({ message: "Password reset failed" });
  }
};

