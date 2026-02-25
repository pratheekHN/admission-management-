const Admission = require('../models/Admission');
const Program = require('../models/Program');
const SeatMatrix = require('../models/SeatMatrix');
const Applicant = require('../models/Applicant');
const AcademicYear = require('../models/AcademicYear');

exports.getDashboard = async (req, res) => {
  try {
    const activeYear = await AcademicYear.findOne({ isActive: true });
    
    if (!activeYear) {
      return res.render('dashboard', {
        stats: {
          totalIntake: 0,
          totalAdmitted: 0,
          pendingDocuments: 0,
          feePending: 0,
          quotaWise: {}
        },
        user: req.session,
        message: 'No active academic year'
      });
    }

    // Get all seat matrices for active year
    const seatMatrices = await SeatMatrix.find({ academicYear: activeYear._id })
      .populate('program');

    let totalIntake = 0;
    let totalAdmitted = 0;
    const quotaWise = {
      KCET: { total: 0, filled: 0 },
      COMEDK: { total: 0, filled: 0 },
      Management: { total: 0, filled: 0 }
    };

    seatMatrices.forEach(matrix => {
      totalIntake += matrix.program.totalIntake;
      
      quotaWise.KCET.total += matrix.quotas.kcet.total;
      quotaWise.KCET.filled += matrix.quotas.kcet.filled;
      
      quotaWise.COMEDK.total += matrix.quotas.comedk.total;
      quotaWise.COMEDK.filled += matrix.quotas.comedk.filled;
      
      quotaWise.Management.total += matrix.quotas.management.total;
      quotaWise.Management.filled += matrix.quotas.management.filled;
    });

    totalAdmitted = quotaWise.KCET.filled + quotaWise.COMEDK.filled + quotaWise.Management.filled;

    // Pending documents
    const pendingDocuments = await Applicant.countDocuments({
      documentStatus: 'Pending',
      academicYear: activeYear._id
    });

    // Fee pending
    const feePending = await Admission.countDocuments({
      feeStatus: 'Pending',
      academicYear: activeYear._id
    });

    res.render('dashboard', {
      stats: {
        totalIntake,
        totalAdmitted,
        remainingSeats: totalIntake - totalAdmitted,
        pendingDocuments,
        feePending,
        quotaWise
      },
      activeYear: activeYear.year,
      user: req.session
    });
  } catch (error) {
    console.error('Dashboard Error:', error);
    res.status(500).render('error', {
      message: 'Error loading dashboard',
      user: req.session
    });
  }
};

exports.getReports = async (req, res) => {
  try {
    const activeYear = await AcademicYear.findOne({ isActive: true });

    const admissions = await Admission.find({ academicYear: activeYear._id })
      .populate('applicant')
      .populate('program');

    const quotaWiseData = {
      KCET: admissions.filter(a => a.quotaType === 'KCET'),
      COMEDK: admissions.filter(a => a.quotaType === 'COMEDK'),
      Management: admissions.filter(a => a.quotaType === 'Management')
    };

    res.render('reports', {
      quotaWiseData,
      totalAdmissions: admissions.length,
      activeYear: activeYear?.year,
      user: req.session
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error generating reports',
      user: req.session
    });
  }
};
