const User = require('../../models/user/user.model');

const Subject = require('../../models/subject/subjectModel');

const assignStandard = async (req, res) => {
  const teacherId = req.params.id;
  
  const subjects = await Subject.find({ teacherId }).populate('stdId', 'stdName section');
  
  const standards = subjects.map(s => s.stdId).filter((v, i, a) => a.findIndex(t => (t._id.toString() === v._id.toString())) === i);
  
  res.json(standards);
};


const viewTeacherProfile = async (req, res) => {
    try {
        const teacherId = req.params.id;
        console.log("Teacher id is: ", teacherId);
        const teacher = await User.findOne({_id: teacherId, role: "teacher"});
        if (!teacher){
            return res.status(404).json({message: "Teacher not found."})
        }
        // console.log("Teacher Info: ", teacher);
        // const 
        // console.log("View teacher profile.");
        res.status(200).json({
            name: teacher.name,
            first_name: teacher.first_name,
            last_name: teacher.last_name,
            email: teacher.email,
            role: teacher.role
        });
    } catch (error) {
        console.error("Error: ", error);
        res.status(500).json({message: "Server error"});
    }
};

module.exports = { viewTeacherProfile, assignStandard }