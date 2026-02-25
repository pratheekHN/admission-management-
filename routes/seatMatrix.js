const express = require('express');
const seatMatrixController = require('../controllers/seatMatrixController');
const { isAuthenticated, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', isAuthenticated, requireRole(['Admin', 'Admission Officer']), seatMatrixController.getSeatMatrices);
router.post('/', isAuthenticated, requireRole(['Admin']), seatMatrixController.createSeatMatrix);
router.get('/:id/status', isAuthenticated, seatMatrixController.getSeatStatus);
router.post('/check-availability', isAuthenticated, seatMatrixController.checkSeatAvailability);

module.exports = router;
