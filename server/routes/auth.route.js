import express from "express";
import { loginUser } from "../controllers/auth.controller.js";

const router = express.Router();

// Login route (public)
router.post("/login", loginUser);


export default router;
