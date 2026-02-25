const express = require('express');
const admissionController = require('../controllers/admissionController');
const { isAuthenticated, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', isAuthenticated, admissionController.getAdmissions);
router.get('/allocate-page', isAuthenticated, requireRole(['Admission Officer', 'Admin']), admissionController.allocateSeatPage);
router.post('/allocate', isAuthenticated, requireRole(['Admission Officer', 'Admin']), admissionController.allocateSeat);
router.post('/confirm', isAuthenticated, requireRole(['Admission Officer', 'Admin']), admissionController.confirmAdmission);
router.get('/:id', isAuthenticated, admissionController.getAdmissionDetail);

module.exports = router;
