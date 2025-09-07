import express from "express";
import {
  addStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} from "../controllers/student.controller.js";

import { protect, adminOnly } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", protect, adminOnly, addStudent);        // Add student
router.get("/", protect, adminOnly, getAllStudents);     // Get all students (paginated)
router.get("/:id", protect, getStudentById);             // Get single student (admin OR self)
router.put("/:id", protect, updateStudent);              // Update student (admin OR self)
router.delete("/:id", protect, adminOnly, deleteStudent);// Delete student (admin only)

export default router;
