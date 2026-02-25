const mongoose = require('mongoose');

const seatMatrixSchema = new mongoose.Schema({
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
  quotas: {
    kcet: {
      total: {
        type: Number,
        default: 0
      },
      filled: {
        type: Number,
        default: 0
      }
    },
    comedk: {
      total: {
        type: Number,
        default: 0
      },
      filled: {
        type: Number,
        default: 0
      }
    },
    management: {
      total: {
        type: Number,
        default: 0
      },
      filled: {
        type: Number,
        default: 0
      }
    }
  },
  supernumerarySeats: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SeatMatrix', seatMatrixSchema);
