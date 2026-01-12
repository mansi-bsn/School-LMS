const bcrypt = require('bcrypt');
const User = require('../../models/user/user.model');
const Standard = require('../../models/standard/standardModel');
const Subject = require('../../models/subject/subjectModel');

// Teacher controller 

const getTeacher = async (req, res) => {
  const allTeacher = await User.find({role: "teacher"});
  console.log("All Teacher: ", allTeacher);
  res.json(allTeacher);
}

const TeacherRegister = async (req, res) => {
  try {
    console.log("Req body:", req.body);

    const { subjectIds } = req.body;

    // hash password
    const hash = await bcrypt.hash(req.body.password, 10);
    req.body.password = hash;

    // create teacher
    const teacher = new User({
      ...req.body,
      role: 'teacher',
      assignedSubjects: subjectIds || []
    });

    await teacher.save();

    // assign teacher to subjects
    if (subjectIds && subjectIds.length > 0) {
      await Subject.updateMany(
        { _id: { $in: subjectIds } },
        { $set: { teacherId: teacher._id } }
      );
    }

    res.status(201).json({
      message: 'Teacher registered & subjects assigned successfully',
      teacher
    });

  } catch (error) {
    res.status(500).json({
      message: 'Error creating teacher',
      error: error.message
    });
  }
};

const editTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { subjectIds, ...rest } = req.body;

    const teacher = await User.findById(id);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    // update teacher fields
    Object.assign(teacher, rest);

    // update subject assignments
    if (subjectIds) {
      // remove teacher from old subjects
      await Subject.updateMany(
        { teacherId: id },
        { $set: { teacherId: null } }
      );

      // assign teacher to new subjects
      await Subject.updateMany(
        { _id: { $in: subjectIds } },
        { $set: { teacherId: id } }
      );

      teacher.assignedSubjects = subjectIds;
    }

    await teacher.save();

    res.status(200).json({
      message: "Teacher updated successfully",
      teacher
    });

  } catch (error) {
    res.status(500).json({
      message: "Error updating teacher",
      error: error.message
    });
  }
};

const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;

    const teacher = await User.findById(id);
    if (!teacher || teacher.role !== "teacher") {
      return res.status(404).json({ message: "Teacher not found" });
    }

    // 🔍 Check if students exist under this teacher
    const studentsCount = await User.countDocuments({
      assignedTeacher: id,
      role: "student"
    });

    if (studentsCount > 0) {
      return res.status(409).json({
        message: "Cannot delete teacher. Students are still assigned."
      });
    }

    // Unassign from subjects
    await Subject.updateMany(
      { teacherId: id },
      { $set: { teacherId: null } }
    );

    // Delete teacher
    await User.findByIdAndDelete(id);

    res.status(200).json({
      message: "Teacher deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting teacher",
      error: error.message
    });
  }
};

const getStandard = async (req, res) => {
  const allStandard = await Standard.find();
  console.log("All Standard: ", allStandard);
  res.json(allStandard);
}

const addStandard = async (req, res) => {
    try {
        console.log("Req body: ", req.body);
        const standard = new Standard(req.body);
        await standard.save();
        res.json("Standard created successfully...");
    } catch (error) {
        res.status(500).json({ message: 'Error creating standard.', "status": 500, error: error.message });
    }
}

const editStandard = async (req, res) => {
  try {
    const standard = await Standard.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!standard) return res.status(404).json({ message: "Standard not found" });

    res.json({ message: "Standard updated", standard });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteStandard = async (req, res) => {
  try {
    const { id } = req.params;

    const standard = await Standard.findById(id);
    if (!standard) {
      return res.status(404).json({ message: "Standard not found" });
    }

    await Subject.deleteMany({ stdId: id });

    await Standard.findByIdAndDelete(id);

    res.status(200).json({
      message: "Standard and all related subjects deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting standard",
      error: error.message
    });
  }
};

// subject controller 
const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject
      .find()
      .populate('stdId', 'stdName')
      .populate('teacherId', 'name email');

    res.status(200).json({
      message: "Subjects fetched successfully",
      data: subjects
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching subjects",
      error: error.message
    });
  }
};

const addSubject = async (req, res) => {
    try {
        console.log("Req body: ", req.body);
        const subject = await new Subject(req.body);
        await subject.save();
        res.json("Subject created successfully...");
    } catch (error) {
        res.status(500).json({ message: 'Error creating standard.', "status": 500, error: error.message });
    }
}

const editSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndUpdate(req.params.id, req.body, { new: true });

    if (!subject) return res.status(404).json({ message: "Subject not found" });

    res.json({ message: "Subject updated", subject });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);

    if (!subject) return res.status(404).json({ message: "Subject not found" });

    res.json({ message: "Subject deleted" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getTeacher,
  TeacherRegister,
  editTeacher,
  deleteTeacher,
  getStandard,
  addStandard,
  editStandard,
  deleteStandard,
  getSubjects,
  addSubject,
  editSubject,
  deleteSubject
};
