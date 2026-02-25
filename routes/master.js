const express = require('express');
const masterController = require('../controllers/masterController');
const { isAuthenticated, requireRole } = require('../middleware/auth');

const router = express.Router();

// Institutions
router.get('/institutions', isAuthenticated, requireRole(['Admin']), masterController.getInstitutions);
router.post('/institutions', isAuthenticated, requireRole(['Admin']), masterController.createInstitution);

// Campuses
router.get('/campuses', isAuthenticated, requireRole(['Admin']), masterController.getCampuses);
router.post('/campuses', isAuthenticated, requireRole(['Admin']), masterController.createCampus);

// Departments
router.get('/departments', isAuthenticated, requireRole(['Admin']), masterController.getDepartments);
router.post('/departments', isAuthenticated, requireRole(['Admin']), masterController.createDepartment);

// Programs
router.get('/programs', isAuthenticated, requireRole(['Admin']), masterController.getPrograms);
router.post('/programs', isAuthenticated, requireRole(['Admin']), masterController.createProgram);

// Academic Years
router.get('/academic-years', isAuthenticated, requireRole(['Admin']), masterController.getAcademicYears);
router.post('/academic-years', isAuthenticated, requireRole(['Admin']), masterController.createAcademicYear);

module.exports = router;
