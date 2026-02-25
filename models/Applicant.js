const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
  applicationNumber: {
    type: String,
    unique: true,
    required: true
  },
  firstName: {
    type: String,
    required: true
  },
  lastName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: String,
  dateOfBirth: Date,
  category: {
    type: String,
    enum: ['General', 'SC', 'ST', 'OBC', 'Others'],
    required: true
  },
  entryType: {
    type: String,
    enum: ['Regular', 'Lateral'],
    required: true
  },
  quotaType: {
    type: String,
    enum: ['KCET', 'COMEDK', 'Management'],
    required: true
  },
  program: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Program'
  },
  academicYear: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'AcademicYear'
  },
  marks: Number,
  documentStatus: {
    type: String,
    enum: ['Pending', 'Submitted', 'Verified'],
    default: 'Pending'
  },
  // Up to 15 custom fields
  field1: String,
  field2: String,
  field3: String,
  field4: String,
  field5: String,
  field6: String,
  field7: String,
  field8: String,
  field9: String,
  field10: String,

  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Applicant', applicantSchema);
