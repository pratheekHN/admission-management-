const Admission = require('../models/Admission');
const Applicant = require('../models/Applicant');
const SeatMatrix = require('../models/SeatMatrix');
const Program = require('../models/Program');
const AcademicYear = require('../models/AcademicYear');
const Institution = require('../models/Institution');

function generateAdmissionNumber(institution, year, program, quota, sequence) {
  return `${institution}/${year}/${program.courseType}/${program.code}/${quota}/${String(sequence).padStart(4, '0')}`;
}

exports.getAdmissions = async (req, res) => {
  try {
    const admissions = await Admission.find()
      .populate('applicant')
      .populate('program')
      .populate('academicYear');

    res.render('admissions/list', {
      admissions,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching admissions',
      user: req.session
    });
  }
};

exports.allocateSeatPage = async (req, res) => {
  try {
    const programs = await Program.find().populate({
      path: 'department',
      populate: { path: 'campus', populate: { path: 'institution' } }
    });
    const academicYears = await AcademicYear.find();

    res.render('admissions/allocate', {
      programs,
      academicYears,
      user: req.session
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error loading allocation page',
      user: req.session
    });
  }
};

exports.allocateSeat = async (req, res) => {
  try {
    const { applicantId, programId, academicYearId, quotaType, allotmentNumber } = req.body;

    // Validate inputs
    if (!applicantId || !programId || !academicYearId || !quotaType) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Check seat availability
    const seatMatrix = await SeatMatrix.findOne({
      program: programId,
      academicYear: academicYearId
    });

    if (!seatMatrix) {
      return res.status(400).json({
        success: false,
        message: 'Seat matrix not found'
      });
    }

    const quotaLower = quotaType.toLowerCase();
    const quota = seatMatrix.quotas[quotaLower];

    if (quota.filled >= quota.total) {
      return res.status(400).json({
        success: false,
        message: `${quotaType} quota is full`
      });
    }

    // Check if applicant already has an admission
    const existingAdmission = await Admission.findOne({ applicant: applicantId });
    if (existingAdmission) {
      return res.status(400).json({
        success: false,
        message: 'Applicant already has an admission record'
      });
    }

    // Get program and institution for admission number generation
    const program = await Program.findById(programId);
    const applicant = await Applicant.findById(applicantId);
    const academicYear = await AcademicYear.findById(academicYearId);
    const dept = await require('../models/Department').find({ _id: program.department });

    // Generate admission number
    const admissionCount = await Admission.countDocuments({ program: programId, quotaType });
    const admissionNumber = generateAdmissionNumber(
      'INST',
      academicYear.year.split('-')[0],
      program,
      quotaType.substring(0, 3).toUpperCase(),
      admissionCount + 1
    );

    // Create admission
    const admission = await Admission.create({
      admissionNumber,
      applicant: applicantId,
      program: programId,
      academicYear: academicYearId,
      quotaType,
      allotmentNumber: allotmentNumber || '',
      admissionStatus: 'Allocated'
    });

    // Update seat matrix
    quota.filled += 1;
    await seatMatrix.save();

    // Update applicant
    await Applicant.findByIdAndUpdate(applicantId, {
      program: programId,
      academicYear: academicYearId,
      quotaType
    });

    res.json({
      success: true,
      message: 'Seat allocated successfully',
      admissionNumber: admissionNumber
    });
  } catch (error) {
    console.error('Allocation Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.confirmAdmission = async (req, res) => {
  try {
    const { admissionId, feeStatus } = req.body;

    if (feeStatus !== 'Paid') {
      return res.status(400).json({
        success: false,
        message: 'Fee must be marked as Paid to confirm admission'
      });
    }

    const admission = await Admission.findByIdAndUpdate(
      admissionId,
      {
        feeStatus: 'Paid',
        admissionStatus: 'Confirmed',
        seatConfirmed: true,
        admittedAt: new Date()
      },
      { new: true }
    );

    res.json({
      success: true,
      message: 'Admission confirmed successfully',
      data: admission
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAdmissionDetail = async (req, res) => {
  try {
    const admission = await Admission.findById(req.params.id)
      .populate('applicant')
      .populate('program')
      .populate('academicYear');

    if (!admission) {
      return res.status(404).render('error', {
        message: 'Admission not found',
        user: req.session
      });
    }

    res.render('admissions/detail', {
      admission,
      user: req.session
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching admission details',
      user: req.session
    });
  }
};
