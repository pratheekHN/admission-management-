const mongoose = require('mongoose');

const admissionSchema = new mongoose.Schema({
  admissionNumber: {
    type: String,
    unique: true,
    required: true,
    immutable: true
  },
  applicant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Applicant',
    required: true
  },
  program: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program',
    required: true
  },
  academicYear: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AcademicYear',
    required: true
  },
  quotaType: {
    type: String,
    enum: ['KCET', 'COMEDK', 'Management'],
    required: true
  },
  allotmentNumber: String,
  admissionStatus: {
    type: String,
    enum: ['Allocated', 'Confirmed', 'Rejected', 'Withdrawn'],
    default: 'Allocated'
  },
  feeStatus: {
    type: String,
    enum: ['Pending', 'Paid'],
    default: 'Pending'
  },
  seatConfirmed: {
    type: Boolean,
    default: false
  },
  admittedAt: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Admission', admissionSchema);
