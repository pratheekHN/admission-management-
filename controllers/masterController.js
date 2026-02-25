const Institution = require('../models/Institution');
const Campus = require('../models/Campus');
const Department = require('../models/Department');
const Program = require('../models/Program');
const AcademicYear = require('../models/AcademicYear');

// Institution Controllers
exports.getInstitutions = async (req, res) => {
  try {
    const institutions = await Institution.find();
    res.render('master/institutions', {
      institutions,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching institutions',
      user: req.session
    });
  }
};

exports.createInstitution = async (req, res) => {
  try {
    const { code, name, city, state, contactEmail, contactPhone, supernumerarySeats } = req.body;

    if (!code || !name) {
      return res.status(400).render('master/institutions', {
        message: 'Code and Name are required',
        user: req.session
      });
    }

    await Institution.create({
      code: code.toUpperCase(),
      name,
      city,
      state,
      contactEmail,
      contactPhone,
      supernumerarySeats: supernumerarySeats || 0
    });

    res.redirect('/institutions?message=Institution created successfully');
  } catch (error) {
    console.log('Error:', error);
    res.status(500).render('error', {
      message: 'Error creating institution',
      user: req.session
    });
  }
};

// Campus Controllers
exports.getCampuses = async (req, res) => {
  try {
    const campuses = await Campus.find().populate('institution');
    const institutions = await Institution.find();
    res.render('master/campuses', {
      campuses,
      institutions,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching campuses',
      user: req.session
    });
  }
};

exports.createCampus = async (req, res) => {
  try {
    const { code, name, institution, city, location } = req.body;

    if (!code || !name || !institution) {
      return res.status(400).json({
        success: false,
        message: 'Code, Name, and Institution are required'
      });
    }

    await Campus.create({
      code: code.toUpperCase(),
      name,
      institution,
      city,
      location
    });

    res.json({ success: true, message: 'Campus created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Department Controllers
exports.getDepartments = async (req, res) => {
  try {
    const departments = await Department.find().populate({
      path: 'campus',
      populate: { path: 'institution' }
    });
    const campuses = await Campus.find().populate('institution');
    res.render('master/departments', {
      departments,
      campuses,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching departments',
      user: req.session
    });
  }
};

exports.createDepartment = async (req, res) => {
  try {
    const { code, name, campus } = req.body;

    if (!code || !name || !campus) {
      return res.status(400).json({
        success: false,
        message: 'Code, Name, and Campus are required'
      });
    }

    await Department.create({
      code: code.toUpperCase(),
      name,
      campus
    });

    res.json({ success: true, message: 'Department created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Program Controllers
exports.getPrograms = async (req, res) => {
  try {
    const programs = await Program.find().populate({
      path: 'department',
      populate: {
        path: 'campus',
        populate: { path: 'institution' }
      }
    });
    const departments = await Department.find().populate({
      path: 'campus',
      populate: { path: 'institution' }
    });
    res.render('master/programs', {
      programs,
      departments,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching programs',
      user: req.session
    });
  }
};

exports.createProgram = async (req, res) => {
  try {
    const { code, name, department, courseType, totalIntake } = req.body;

    if (!code || !name || !department || !courseType || !totalIntake) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    await Program.create({
      code: code.toUpperCase(),
      name,
      department,
      courseType,
      totalIntake: parseInt(totalIntake)
    });

    res.json({ success: true, message: 'Program created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Academic Year Controllers
exports.getAcademicYears = async (req, res) => {
  try {
    const academicYears = await AcademicYear.find();
    res.render('master/academicYears', {
      academicYears,
      user: req.session,
      message: req.query.message
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error fetching academic years',
      user: req.session
    });
  }
};

exports.createAcademicYear = async (req, res) => {
  try {
    const { year, startDate, endDate, isActive } = req.body;

    if (!year) {
      return res.status(400).json({
        success: false,
        message: 'Year is required'
      });
    }

    // If this is set as active, deactivate others
    if (isActive === 'on') {
      await AcademicYear.updateMany({}, { isActive: false });
    }

    await AcademicYear.create({
      year,
      startDate,
      endDate,
      isActive: isActive === 'on'
    });

    res.json({ success: true, message: 'Academic Year created successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
