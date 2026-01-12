const User = require('../../models/user/user.model');

//Mark attendance for multiple students
const markAttendance = async (req, res) => {
  try {
    const { standardId, date, attendanceRecords } = req.body;
    const teacherId = req.user.id;

    if (!standardId || !date || !attendanceRecords || attendanceRecords.length === 0) {
      return res.status(400).json({
        message: "Please provide standardId, date, and attendanceRecords"
      });
    }

    const attendanceData = [];
    const attendanceDate = new Date(date);

    //each student's attendance
    for (const record of attendanceRecords) {
      const student = await User.findOne({
        _id: record.studentId,
        role: "student",
        standardId: standardId
      });

      if (!student) {
        continue; 
      }

      const existingAttendanceIndex = student.attendance.findIndex(
        att => att.date.toDateString() === attendanceDate.toDateString()
      );

      if (existingAttendanceIndex >= 0) {
        // Update existing attendance
        student.attendance[existingAttendanceIndex] = {
          date: attendanceDate,
          status: record.status,
          markedBy: teacherId,
          remark: record.remark || ""
        };
      } else {
        // Add new attendance
        student.attendance.push({
          date: attendanceDate,
          status: record.status,
          markedBy: teacherId,
          remark: record.remark || ""
        });
      }

      await student.save();
      attendanceData.push({
        studentId: student._id,
        name: student.name,
        status: record.status
      });
    }

    res.status(200).json({
      message: "Attendance marked successfully",
      date: attendanceDate,
      totalMarked: attendanceData.length,
      data: attendanceData
    });

  } catch (error) {
    res.status(500).json({
      message: "Error marking attendance",
      error: error.message
    });
  }
};

// Get attendance for a specific student
const getStudentAttendance = async (req, res) => {
  try {
    const { studentId } = req.params;
    const { startDate, endDate } = req.query;

    const student = await User.findOne({
      _id: studentId,
      role: "student"
    });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // Filter attendance by date range if provided
    let filteredAttendance = student.attendance;

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      filteredAttendance = student.attendance.filter(
        att => att.date >= start && att.date <= end
      );
    }

    // Calculate statistics
    const totalDays = filteredAttendance.length;
    const present = filteredAttendance.filter(att => att.status === 'present').length;
    const absent = filteredAttendance.filter(att => att.status === 'absent').length;
    const leave = filteredAttendance.filter(att => att.status === 'leave').length;

    res.status(200).json({
      message: "Student attendance fetched successfully",
      student: {
        id: student._id,
        name: student.name,
        standard: student.std
      },
      statistics: {
        totalDays,
        present,
        absent,
        leave,
        attendancePercentage: totalDays > 0 ? ((present / totalDays) * 100).toFixed(2) : 0
      },
      attendance: filteredAttendance
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching student attendance",
      error: error.message
    });
  }
};

// GET /api/attendance/standard/:standardId
const getStandardAttendance = async (req, res) => {
  try {
    const { standardId } = req.params;
    const { date } = req.query;

    // Get all students in this standard
    const students = await User.find({
      role: "student",
      standardId: standardId
    }).select('name email std attendance');

    if (!students || students.length === 0) {
      return res.status(404).json({ message: "No students found in this standard" });
    }

    // Filter attendance for specific date
    let attendanceData = [];
    if (date) {
      const targetDate = new Date(date);
      attendanceData = students.map(student => {
        const dayAttendance = student.attendance.find(
          att => att.date.toDateString() === targetDate.toDateString()
        );
        return {
          studentId: student._id,
          name: student.name,
          status: dayAttendance ? dayAttendance.status : "not marked"
        };
      });
    }

    res.status(200).json({
      message: "Standard attendance fetched successfully",
      standardId,
      totalStudents: students.length,
      date: date || "All dates",
      attendance: attendanceData.length > 0 ? attendanceData : students.map(s => ({
        studentId: s._id,
        name: s.name,
        totalAttendance: s.attendance.length
      }))
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching standard attendance",
      error: error.message
    });
  }
};

// Get my attendance (for students)
const getMyAttendance = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { startDate, endDate } = req.query;

    const student = await User.findById(studentId);

    if (!student || student.role !== "student") {
      return res.status(404).json({ message: "Student not found" });
    }

    let filteredAttendance = student.attendance;

    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      filteredAttendance = student.attendance.filter(
        att => att.date >= start && att.date <= end
      );
    }

    // Sort by date descending
    filteredAttendance.sort((a, b) => b.date - a.date);

    const totalDays = filteredAttendance.length;
    const present = filteredAttendance.filter(att => att.status === 'present').length;
    const absent = filteredAttendance.filter(att => att.status === 'absent').length;
    const leave = filteredAttendance.filter(att => att.status === 'leave').length;

    res.status(200).json({
      message: "Your attendance fetched successfully",
      statistics: {
        totalDays,
        present,
        absent,
        leave,
        attendancePercentage: totalDays > 0 ? ((present / totalDays) * 100).toFixed(2) : 0
      },
      attendance: filteredAttendance
    });

  } catch (error) {
    res.status(500).json({
      message: "Error fetching your attendance",
      error: error.message
    });
  }
};

module.exports = {
  markAttendance,
  getStudentAttendance,
  getStandardAttendance,
  getMyAttendance
};

