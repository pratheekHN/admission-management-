const express = require('express');
const applicantController = require('../controllers/applicantController');
const { isAuthenticated, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', isAuthenticated, requireRole(['Admin', 'Admission Officer']), applicantController.getApplicants);
router.get('/create', isAuthenticated, requireRole(['Admission Officer', 'Admin']), applicantController.createApplicantPage);
router.post('/', isAuthenticated, requireRole(['Admission Officer', 'Admin']), applicantController.createApplicant);
router.get('/:id', isAuthenticated, applicantController.getApplicantDetail);
router.put('/:id', isAuthenticated, requireRole(['Admission Officer', 'Admin']), applicantController.updateApplicant);

module.exports = router;
