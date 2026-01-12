const express = require('express');
const authController = require('../../controllers/auth/authController');
// const teacherController = require('../../controllers/teacher/teacherController');
const studentController = require('../../controllers/student/studentController');
const { checkRole } = require('../../utils/checkRole');
const authMiddleware = require('../../middlewares/auth')
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Welcome to the student API route.' });
})

// router.post('/register', authController.register);
router.post('/login', authController.login);

// router.post('/addStudent', authMiddleware.authToken, checkRole(['admin', 'teacher']), studentController.StudentRegister);
router.get('/viewStudent/:id', authMiddleware.authToken, checkRole(['admin', 'teacher', 'student']), studentController.viewStudentProfile);

module.exports = router;
