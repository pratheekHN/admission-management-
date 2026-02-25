const Applicant = require('../models/Applicant');
const Program = require('../models/Program');
const AcademicYear = require('../models/AcademicYear');

exports.getApplicants = async (req, res) => {
  try {
    const applicants = await Applicant.find()
      .populate('program')
      .populate('academicYear');

    const programs = await Program.find().populate({
      path: 'department',
      populate: { path: 'campus', populate: { path: 'institution' } }
    });
    const academicYears = await AcademicYear.find();

    res.render('applicants/list', {
      applicants,
      programs,
      academicYears,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching applicants',
      user: req.session
    });
  }
};

exports.createApplicantPage = async (req, res) => {
  try {
    const programs = await Program.find().populate({
      path: 'department',
      populate: { path: 'campus', populate: { path: 'institution' } }
    });
    const academicYears = await AcademicYear.find();

    res.render('applicants/create', {
      programs,
      academicYears,
      user: req.session
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error loading create page',
      user: req.session
    });
  }
};

exports.createApplicant = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth,
      category,
      entryType,
      quotaType,
      program,
      academicYear,
      marks,
      documentStatus,
      field1,
      field2,
      field3,
      field4,
      field5,
      field6,
      field7,
      field8,
      field9,
      field10
    } = req.body;

    if (!firstName || !lastName || !email || !program || !academicYear) {
      return res.status(400).json({
        success: false,
        message: 'Required fields missing'
      });
    }

    // Generate application number
    const count = await Applicant.countDocuments();
    const applicationNumber = `APP${Date.now()}${count + 1}`;

    await Applicant.create({
      applicationNumber,
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth,
      category: category || 'General',
      entryType: entryType || 'Regular',
      quotaType: quotaType || 'Management',
      program,
      academicYear,
      marks,
      documentStatus: documentStatus || 'Pending',
      field1,
      field2,
      field3,
      field4,
      field5,
      field6,
      field7,
      field8,
      field9,
      field10
    });

    res.json({ success: true, message: 'Applicant created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getApplicantDetail = async (req, res) => {
  try {
    const applicant = await Applicant.findById(req.params.id)
      .populate('program')
      .populate('academicYear');

    if (!applicant) {
      return res.status(404).render('error', {
        message: 'Applicant not found',
        user: req.session
      });
    }

    res.render('applicants/detail', {
      applicant,
      user: req.session
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching applicant details',
      user: req.session
    });
  }
};

exports.updateApplicant = async (req, res) => {
  try {
    const { id } = req.params;
    const { documentStatus } = req.body;

    const applicant = await Applicant.findByIdAndUpdate(
      id,
      { documentStatus },
      { new: true }
    );

    res.json({ success: true, data: applicant });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
