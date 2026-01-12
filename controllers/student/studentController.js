const bcrypt = require('bcrypt');

const User = require('../../models/user/user.model');
const Standard = require('../../models/standard/standardModel')

const getStudent = async (req, res) => {
    const allStudent = await User.find({role: "student"});
    console.log("All Teacher: ", allStudent);
    res.json(allStudent);
}

const StudentRegister = async (req, res) => {
  try {
    const { teacherId, standardId } = req.body;

    // Validate teacher
    const teacher = await User.findById(teacherId);
    if (!teacher || teacher.role !== "teacher") {
      return res.status(400).json({ message: "Invalid teacher selected" });
    }

    // Validate standard
    const standard = await Standard.findById(standardId);
    if (!standard) {
      return res.status(400).json({ message: "Invalid standard selected" });
    }

    // Hash password
    const hash = await bcrypt.hash(req.body.password, 10);

    // Create student
    const student = await User.create({
      ...req.body,
      password: hash,
      role: "student",
      assignedTeacher: teacherId,
      standardId
    });

    res.status(201).json({
      message: "Student created & teacher assigned successfully",
      student
    });

  } catch (error) {
    res.status(500).json({
      message: "Error creating student",
      error: error.message
    });
  }
};


const editStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedStudent = await User.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student updated successfully",
            data: updatedStudent
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating teacher",
            error: error.message
        });
    }
}

const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;
    
        // Check if user exists
        const user = await User.findById(id);
    
        if (!user) {
          return res.status(404).json({ message: "User not found" });
        }
    
        // Validate role
        if (user.role !== 'student') {
          return res.status(403).json({ message: "This account is not a student" });
        }
    
        // Delete safely
        await User.findByIdAndDelete(id);
    
        res.status(200).json({
          message: "Student deleted successfully",
          deletedId: id
        });
    
      } catch (error) {
        res.status(500).json({
          message: "Error deleting student",
          error: error.message
        });
      }
}

const viewStudentProfile = async (req, res) => {
    try {
        const studentId = req.params.id;
        console.log("Student id is: ", studentId);
        const student = await User.findOne({_id: studentId, role: "student"});
        if (!student){
            return res.status(404).json({message: "Student not found."})
        }
        // console.log("Teacher Info: ", teacher);
        // const 
        // console.log("View teacher profile.");
        res.status(200).json({
            name: student.name,
            first_name: student.first_name,
            last_name: student.last_name,
            email: student.email,
            role: student.role
        });
    } catch (error) {
        console.error("Error: ", error);
        res.status(500).json({message: "Server error"});
    }
};

module.exports = {
    getStudent,
    StudentRegister,
    editStudent,
    deleteStudent,
    viewStudentProfile
};
