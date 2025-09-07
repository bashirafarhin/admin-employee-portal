import User from "../database/models/user.model.js";
import { generateToken } from "../utils/token.js";
import Student from "../database/models/student.model.js";

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Find user by email
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 2. Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 3. Generate token
    const token = generateToken(user);

    // 4. Prepare user response
    let userResponse = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    // 5. If role = student, fetch student profile
    if (user.role === "student") {
      const studentProfile = await Student.findOne({ user: user._id });
      if (studentProfile) {
        userResponse = {
          ...userResponse,
          _id: studentProfile._id,
          course: studentProfile.course || "",
          enrollmentDate: studentProfile.enrollmentDate,
        };
      }
    }

    // 6. Send response
    res.json({
      token,
      user: userResponse,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};