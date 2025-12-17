// import mongoose from "mongoose";

// const BlogSchema = new mongoose.Schema(
//   {
//     title: { type: String, required: true },
//     content: { type: String, required: true }, // HTML content
//     image: { type: String, required: true },
//   },
//   { timestamps: true }
// );

// export default mongoose.model("Blog", BlogSchema);
// models/Blog.js
import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", BlogSchema);
