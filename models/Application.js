// import mongoose from "mongoose";

// const applicationSchema = new mongoose.Schema({
//   yourName: String,
//   yourEmail: String,
//   mobileNumber: String,
//   jobTitle: String,
//   designation: String,
//   experienceYears: String,
//   skills: String,
//   salaryExpectation: String,
//   description: String,

//   status: {
//     type: String,
//     default: "view",
//   },

//   // ✅ REQUIRED FIELD
//   appliedDate: {
//     type: Date,
//     default: Date.now, // ⚠️ DO NOT use Date.now()
//   },

//   pdfFile: {
//     data: Buffer,
//     contentType: String,
//   },
// });

// export default mongoose.model("Application", applicationSchema);


import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  yourName: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  yourEmail: { type: String, required: true },
  experienceYears: { type: String, required: true },
  skills: { type: String, required: true },
  salaryExpectation: { type: String, required: true },

  designation: { type: String },
  description: { type: String },
  appliedDate: { type: Date, default: Date.now },

  jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
  jobTitle: { type: String, required: true },

  status: { type: String, default: "new" },

  pdfFileName: String,
  pdfFile: {
    data: Buffer,
    contentType: String,
    originalName: String,
    size: Number
  }
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);