const express = require('express');
const adminRoutes = require('./admin/index');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const studentRoutes = require('./student/index');
const teacherRoutes = require('./teacher/index');
const attendanceRoutes = require('./attendance/index');
const router = express.Router();

router.use('/attendance', attendanceRoutes);

router.use('/admin', adminRoutes);
router.use('/teacher', teacherRoutes);
router.use('/student', studentRoutes);

module.exports = router;
