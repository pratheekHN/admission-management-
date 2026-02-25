const express = require('express');
const dashboardController = require('../controllers/dashboardController');
const { isAuthenticated } = require('../middleware/auth');

const router = express.Router();

router.get('/', isAuthenticated, dashboardController.getDashboard);
router.get('/reports', isAuthenticated, dashboardController.getReports);

module.exports = router;
