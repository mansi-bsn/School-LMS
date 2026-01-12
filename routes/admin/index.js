const express = require('express');
const authController = require('../../controllers/auth/authController');
const adminController = require('../../controllers/admin/adminController');
const { checkRole } = require('../../utils/checkRole');
const authMiddleware = require('../../middlewares/auth')
const studentController = require('../../controllers/student/studentController');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Welcome to the admin API route.' });
})

router.post('/register', authController.register);
router.post('/login', authController.login);

// teacher crud 
router.get('/viewTeachers', authMiddleware.authToken, checkRole(['admin']), adminController.getTeacher);
router.post('/addTeacher', authMiddleware.authToken, checkRole(['admin']), adminController.TeacherRegister);
router.put('/editTeacher/:id', authMiddleware.authToken, checkRole(['admin']), adminController.editTeacher);
router.delete('/deleteTeacher/:id', authMiddleware.authToken, checkRole(['admin']), adminController.deleteTeacher);
// student crud 
router.get('/viewStudents', authMiddleware.authToken, checkRole(['admin']), studentController.getStudent);
router.post('/addStudent', authMiddleware.authToken, checkRole(['admin']), studentController.StudentRegister);
router.put('/editStudent/:id', authMiddleware.authToken, checkRole(['admin']), studentController.editStudent);
router.delete('/deleteStudent/:id', authMiddleware.authToken, checkRole(['admin']), studentController.deleteStudent);

// standard crud 
router.get('/viewStandards', authMiddleware.authToken, checkRole(['admin']), adminController.getStandard);
router.post('/addStandard', authMiddleware.authToken, checkRole(['admin']), adminController.addStandard);
router.put('/editStandard/:id', authMiddleware.authToken, checkRole(['admin']), adminController.editStandard);
router.delete('/deleteStandard/:id', authMiddleware.authToken, checkRole(['admin']), adminController.deleteStandard);

// subject crud 
router.get('/viewSubjects', authMiddleware.authToken, checkRole(['admin']), adminController.getSubjects);
router.post('/addSubject', authMiddleware.authToken, checkRole(['admin']), adminController.addSubject);
router.put('/editSubject/:id', authMiddleware.authToken, checkRole(['admin']), adminController.editSubject);
router.delete('/deleteSubject/:id', authMiddleware.authToken, checkRole(['admin']), adminController.deleteSubject);

module.exports = router;