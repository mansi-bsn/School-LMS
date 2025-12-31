const express = require('express');
const authController = require('../../controllers/auth/authController');
const adminController = require('../../controllers/admin/adminController');
const studentController = require('../../controllers/student/studentController');
const { checkRole } = require('../../utils/checkRole');
const authMiddleware = require('../../middlewares/auth')
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Welcome to the teacher API route.' });
})

router.post('/register', authController.register);
router.post('/login', authController.login);

router.post('/addTeacher', authMiddleware.authToken, checkRole(['admin']), adminController.TeacherRegister);
router.post('/addStudent', authMiddleware.authToken, checkRole(['admin', 'teacher']), studentController.StudentRegister);

module.exports = router;
