const express = require('express');
const attendanceController = require('../../controllers/attendance/attendanceController');
const { checkRole } = require('../../utils/checkRole');
const authMiddleware = require('../../middlewares/auth');
const router = express.Router();

// Mark attendance for multiple students
router.post('/mark', authMiddleware.authToken, checkRole(['admin', 'teacher']), attendanceController.markAttendance);

//single student attendance get
router.get('/student/:studentId', authMiddleware.authToken, checkRole(['admin', 'teacher']), attendanceController.getStudentAttendance);

// Get all students attendance for standard
router.get('/standard/:standardId', authMiddleware.authToken, checkRole(['admin', 'teacher']), attendanceController.getStandardAttendance);

// Get my attendance (for students)
router.get('/my', authMiddleware.authToken, checkRole(['student']), attendanceController.getMyAttendance);

module.exports = router;

