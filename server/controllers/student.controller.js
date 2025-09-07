import Student from "../database/models/student.model.js";
import User from "../database/models/user.model.js";

export const getAllStudents = async (req, res) => {
  try {
    let { page = 1, pageSize = 10 } = req.query;
    page = Number(page);
    pageSize = Number(pageSize);

    const totalStudents = await Student.countDocuments();

    const students = await Student.find()
      .populate("user", "name email role")
      .skip((page - 1) * pageSize)
      .limit(pageSize);

    res.json({
      students,
      page,
      pageSize,
      total: totalStudents,
      totalPages: Math.ceil(totalStudents / pageSize),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate("user", "-password");
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }
    res.json(student);
  } catch (error) {
    console.error("Error fetching student:", error);
    res.status(500).json({ message: error.message });
  }
};

export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, course } = req.body;

    // Find the student by ID
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Update User fields if provided
    const userUpdates = {};
    if (name) userUpdates.name = name;
    if (email) userUpdates.email = email;

    const user = await User.findByIdAndUpdate(student.user, userUpdates, {
      new: true,
      runValidators: true,
    });

    // Update Student fields if provided
    const studentUpdates = {};
    if (course) studentUpdates.course = course;

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      studentUpdates,
      { new: true, runValidators: true }
    ).populate("user", "-password");

    res.json({
      message: "Student updated successfully",
      student: updatedStudent,
    });
  } catch (error) {
    console.error("Error updating student:", error);
    res.status(500).json({ message: error.message });
  }
};

// export const deleteStudent = async (req, res) => {
//   try {
//     const { id } = req.params; // userId of the student

//     const user = await User.findById(id);
//     if (!user || user.role !== "student") {
//       return res.status(404).json({ message: "Student not found" });
//     }

//     // Delete student profile
//     await Student.findOneAndDelete({ user: id });

//     // Delete user
//     await User.findByIdAndDelete(id);

//     res.json({ message: "Student deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params; // student ID

    // Find the student by ID
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    const userId = student.user; // store associated user ID

    // Delete the student first
    await Student.findByIdAndDelete(id);

    // Delete the associated user
    await User.findByIdAndDelete(userId);

    res.json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error("Error deleting student:", error);
    res.status(500).json({ message: error.message });
  }
};

export const addStudent = async (req, res) => {
  try {
    const { name, email, password, course } = req.body;
    const user = new User({
      name,
      email,
      password,
      role: "student",
    });
    await user.save();

    // Step 2: Create student profile linked to this user
    const student = new Student({
      user: user._id,
      course,
    });
    await student.save();

    // Step 3: Populate user details before sending back
    const populatedStudent = await Student.findById(student._id)
      .populate("user", "-password");

    res.status(201).json({
      message: "Student created successfully",
      student: populatedStudent,
    });
  } catch (error) {
    console.error("Error adding student:", error);
    res.status(500).json({ message: error.message });
  }
};