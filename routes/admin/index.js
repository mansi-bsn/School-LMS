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

// get subjects 
router.get('/getSubjects', authMiddleware.authToken, checkRole(['admin']), adminController.getSubjects);

// teacher crud 
router.post('/addTeacher', authMiddleware.authToken, checkRole(['admin']), adminController.TeacherRegister);
router.put('/addTeacher/:id', authMiddleware.authToken, checkRole(['admin']), adminController.editTeacher);
router.delete('/addTeacher/:id', authMiddleware.authToken, checkRole(['admin']), adminController.deleteTeacher);
// student crud 
router.post('/addStudent', authMiddleware.authToken, checkRole(['admin']), studentController.StudentRegister);
router.put('/addStudent/:id', authMiddleware.authToken, checkRole(['admin']), studentController.editStudent);
router.delete('/addStudent/:id', authMiddleware.authToken, checkRole(['admin']), studentController.deleteStudent);

// standard crud 
router.post('/addStandard', authMiddleware.authToken, checkRole(['admin']), adminController.addStandard);
router.put('/addStandard/:id', authMiddleware.authToken, checkRole(['admin']), adminController.editStandard);
router.delete('/addStandard/:id', authMiddleware.authToken, checkRole(['admin']), adminController.deleteStandard);

// subject crud 
router.post('/addSubject', authMiddleware.authToken, checkRole(['admin']), adminController.addSubject);
router.put('/addSubject/:id', authMiddleware.authToken, checkRole(['admin']), adminController.editSubject);
router.delete('/addSubject/:id', authMiddleware.authToken, checkRole(['admin']), adminController.deleteSubject);

module.exports = router;