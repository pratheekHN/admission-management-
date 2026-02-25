const SeatMatrix = require('../models/SeatMatrix');
const Program = require('../models/Program');
const AcademicYear = require('../models/AcademicYear');

exports.getSeatMatrices = async (req, res) => {
  try {
    const seatMatrices = await SeatMatrix.find().populate('program').populate('academicYear');
    const programs = await Program.find().populate({
      path: 'department',
      populate: { path: 'campus', populate: { path: 'institution' } }
    });
    const academicYears = await AcademicYear.find();

    res.render('seat-matrix/list', {
      seatMatrices,
      programs,
      academicYears,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching seat matrices',
      user: req.session
    });
  }
};

exports.createSeatMatrix = async (req, res) => {
  try {
    const { program, academicYear, kcetTotal, comedk_total, managementTotal, supernumerarySeats } = req.body;

    if (!program || !academicYear) {
      return res.status(400).json({
        success: false,
        message: 'Program and Academic Year are required'
      });
    }

    const programDoc = await Program.findById(program);
    const totalQuota = parseInt(kcetTotal) + parseInt(comedk_total) + parseInt(managementTotal);

    if (totalQuota !== programDoc.totalIntake) {
      return res.status(400).json({
        success: false,
        message: `Total quota (${totalQuota}) must equal program intake (${programDoc.totalIntake})`
      });
    }

    // Check if seat matrix already exists
    const existing = await SeatMatrix.findOne({ program, academicYear });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Seat matrix already exists for this program and academic year'
      });
    }

    await SeatMatrix.create({
      program,
      academicYear,
      quotas: {
        kcet: { total: parseInt(kcetTotal), filled: 0 },
        comedk: { total: parseInt(comedk_total), filled: 0 },
        management: { total: parseInt(managementTotal), filled: 0 }
      },
      supernumerarySeats: parseInt(supernumerarySeats) || 0
    });

    res.json({ success: true, message: 'Seat matrix created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getSeatStatus = async (req, res) => {
  try {
    const { seatMatrixId } = req.params;
    const seatMatrix = await SeatMatrix.findById(seatMatrixId).populate('program').populate('academicYear');

    res.json({ success: true, data: seatMatrix });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.checkSeatAvailability = async (req, res) => {
  try {
    const { programId, academicYearId, quotaType } = req.body;

    const seatMatrix = await SeatMatrix.findOne({
      program: programId,
      academicYear: academicYearId
    });

    if (!seatMatrix) {
      return res.json({ available: false, message: 'Seat matrix not found' });
    }

    const quotaLower = quotaType.toLowerCase();
    const quota = seatMatrix.quotas[quotaLower];

    if (!quota) {
      return res.json({ available: false, message: 'Invalid quota type' });
    }

    const available = quota.total - quota.filled > 0;
    const remaining = quota.total - quota.filled;

    res.json({
      available,
      remaining,
      total: quota.total,
      filled: quota.filled
    });
  } catch (error) {
    res.status(500).json({ available: false, message: error.message });
  }
};
