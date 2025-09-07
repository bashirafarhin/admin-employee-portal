import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    user: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true, 
    },
    course: { type: String, default: "" }, // optional
    enrollmentDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export default mongoose.model("Student", studentSchema);
