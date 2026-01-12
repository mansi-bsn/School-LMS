const express = require('express');
const authController = require('../../controllers/auth/authController');
const teacherController = require('../../controllers/teacher/teacherController');
const studentController = require('../../controllers/student/studentController');
const attendanceController = require('../../controllers/attendance/attendanceController');
const { checkRole } = require('../../utils/checkRole');
const authMiddleware = require('../../middlewares/auth')
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Welcome to the teacher API route.' });
})

// router.post('/register', authController.register);
router.post('/login', authController.login);


// router.post('/addTeacher', authMiddleware.authToken, checkRole(['admin']), adminController.TeacherRegister);
// student crud 
router.get('/viewStudents', authMiddleware.authToken, checkRole(['admin', 'teacher']), studentController.getStudent);
router.post('/addStudent', authMiddleware.authToken, checkRole(['admin', 'teacher']), studentController.StudentRegister);
router.put('/editStudent/:id', authMiddleware.authToken, checkRole(['admin', 'teacher']), studentController.editStudent);
router.delete('/deleteStudent/:id', authMiddleware.authToken, checkRole(['admin', 'teacher']), studentController.deleteStudent);

//teacher view only their assigned standards
router.get('/assignStandard/:id', authMiddleware.authToken, checkRole(['teacher']), teacherController.assignStandard);

// Attendance Routes for Teachers
router.post('/mark-attendance', authMiddleware.authToken, checkRole(['teacher']), attendanceController.markAttendance);
router.get('/attendance/:studentId', authMiddleware.authToken, checkRole(['teacher']), attendanceController.getStudentAttendance);
router.get('/standard-attendance/:standardId', authMiddleware.authToken, checkRole(['teacher']), attendanceController.getStandardAttendance);

router.get('/viewTeacher/:id', authMiddleware.authToken, checkRole(['teacher']), teacherController.viewTeacherProfile)

module.exports = router;
