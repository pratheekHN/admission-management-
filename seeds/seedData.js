const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('../models/User');
const Institution = require('../models/Institution');
const Campus = require('../models/Campus');
const Department = require('../models/Department');
const Program = require('../models/Program');
const AcademicYear = require('../models/AcademicYear');
const SeatMatrix = require('../models/SeatMatrix');
const Applicant = require('../models/Applicant');

const seedData = async () => {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/admission-crm';
    
    console.log('\n🔄 Connecting to MongoDB...');
    console.log('   URI:', mongoURI.substring(0, 60) + '...\n');
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 10000,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      User.deleteMany({}),
      Institution.deleteMany({}),
      Campus.deleteMany({}),
      Department.deleteMany({}),
      Program.deleteMany({}),
      AcademicYear.deleteMany({}),
      SeatMatrix.deleteMany({}),
      Applicant.deleteMany({})
    ]);

    console.log('🗑️  Cleared existing data\n');

    // Create Users
    const hashedPassword = await bcrypt.hash('password', 8);
    const users = await User.insertMany([
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'Admin'
      },
      {
        name: 'Admission Officer',
        email: 'officer@example.com',
        password: hashedPassword,
        role: 'Admission Officer'
      },
      {
        name: 'Management',
        email: 'management@example.com',
        password: hashedPassword,
        role: 'Management View Only'
      }
    ]);

    console.log('✓ Created Users');

    // Create Institutions
    const institutions = await Institution.insertMany([
      {
        code: 'INST001',
        name: 'Premier Engineering College',
        city: 'Bangalore',
        state: 'Karnataka',
        contactEmail: 'info@pec.edu.in',
        contactPhone: '9876543210',
        supernumerarySeats: 5
      },
      {
        code: 'INST002',
        name: 'Advanced Technical Institute',
        city: 'Pune',
        state: 'Maharashtra',
        contactEmail: 'info@ati.edu.in',
        contactPhone: '9876543211',
        supernumerarySeats: 3
      }
    ]);

    console.log('✓ Created Institutions');

    // Create Campuses
    const campuses = await Campus.insertMany([
      {
        code: 'CAMP001',
        name: 'Main Campus',
        institution: institutions[0]._id,
        city: 'Bangalore',
        location: 'Whitefield'
      },
      {
        code: 'CAMP002',
        name: 'Extension Campus',
        institution: institutions[0]._id,
        city: 'Bangalore',
        location: 'Electronic City'
      },
      {
        code: 'CAMP003',
        name: 'Central Campus',
        institution: institutions[1]._id,
        city: 'Pune',
        location: 'Kondhwa'
      }
    ]);

    console.log('✓ Created Campuses');

    // Create Departments
    const departments = await Department.insertMany([
      {
        code: 'DEPT001',
        name: 'Computer Science & Engineering',
        campus: campuses[0]._id
      },
      {
        code: 'DEPT002',
        name: 'Electronics & Communication',
        campus: campuses[0]._id
      },
      {
        code: 'DEPT003',
        name: 'Mechanical Engineering',
        campus: campuses[1]._id
      },
      {
        code: 'DEPT004',
        name: 'Information Technology',
        campus: campuses[2]._id
      }
    ]);

    console.log('✓ Created Departments');

    // Create Programs
    const programs = await Program.insertMany([
      {
        code: 'CS001',
        name: 'B.Tech Computer Science',
        department: departments[0]._id,
        courseType: 'UG',
        totalIntake: 60
      },
      {
        code: 'CS002',
        name: 'M.Tech Computer Science',
        department: departments[0]._id,
        courseType: 'PG',
        totalIntake: 30
      },
      {
        code: 'EC001',
        name: 'B.Tech Electronics',
        department: departments[1]._id,
        courseType: 'UG',
        totalIntake: 45
      },
      {
        code: 'ME001',
        name: 'B.Tech Mechanical',
        department: departments[2]._id,
        courseType: 'UG',
        totalIntake: 50
      },
      {
        code: 'IT001',
        name: 'B.Tech Information Technology',
        department: departments[3]._id,
        courseType: 'UG',
        totalIntake: 55
      }
    ]);

    console.log('✓ Created Programs');

    // Create Academic Years
    const academicYears = await AcademicYear.insertMany([
      {
        year: '2023-2024',
        startDate: new Date('2023-06-01'),
        endDate: new Date('2024-05-31'),
        isActive: false
      },
      {
        year: '2024-2025',
        startDate: new Date('2024-06-01'),
        endDate: new Date('2025-05-31'),
        isActive: true
      },
      {
        year: '2025-2026',
        startDate: new Date('2025-06-01'),
        endDate: new Date('2026-05-31'),
        isActive: false
      }
    ]);

    console.log('✓ Created Academic Years');

    // Create Seat Matrices
    const seatMatrices = await SeatMatrix.insertMany([
      {
        program: programs[0]._id,
        academicYear: academicYears[1]._id,
        quotas: {
          kcet: { total: 36, filled: 0 },
          comedk: { total: 12, filled: 0 },
          management: { total: 12, filled: 0 }
        },
        supernumerarySeats: 5
      },
      {
        program: programs[1]._id,
        academicYear: academicYears[1]._id,
        quotas: {
          kcet: { total: 18, filled: 0 },
          comedk: { total: 6, filled: 0 },
          management: { total: 6, filled: 0 }
        },
        supernumerarySeats: 2
      },
      {
        program: programs[2]._id,
        academicYear: academicYears[1]._id,
        quotas: {
          kcet: { total: 27, filled: 0 },
          comedk: { total: 9, filled: 0 },
          management: { total: 9, filled: 0 }
        },
        supernumerarySeats: 3
      }
    ]);

    console.log('✓ Created Seat Matrices');

    // Create Applicants
    const applicants = await Applicant.insertMany([
      {
        applicationNumber: 'APP20250001',
        firstName: 'Rajesh',
        lastName: 'Kumar',
        email: 'rajesh@example.com',
        phone: '9876543210',
        dateOfBirth: new Date('2003-05-15'),
        category: 'General',
        entryType: 'Regular',
        quotaType: 'KCET',
        program: programs[0]._id,
        academicYear: academicYears[1]._id,
        marks: 92.5,
        documentStatus: 'Verified',
        field1: 'Extra Data 1'
      },
      {
        applicationNumber: 'APP20250002',
        firstName: 'Priya',
        lastName: 'Sharma',
        email: 'priya@example.com',
        phone: '9876543211',
        dateOfBirth: new Date('2003-08-22'),
        category: 'OBC',
        entryType: 'Regular',
        quotaType: 'COMEDK',
        program: programs[0]._id,
        academicYear: academicYears[1]._id,
        marks: 88.3,
        documentStatus: 'Submitted',
        field1: 'Extra Data 2'
      },
      {
        applicationNumber: 'APP20250003',
        firstName: 'Arjun',
        lastName: 'Rao',
        email: 'arjun@example.com',
        phone: '9876543212',
        dateOfBirth: new Date('2004-01-10'),
        category: 'SC',
        entryType: 'Regular',
        quotaType: 'Management',
        program: programs[0]._id,
        academicYear: academicYears[1]._id,
        marks: 85.0,
        documentStatus: 'Pending',
        field1: 'Extra Data 3'
      },
      {
        applicationNumber: 'APP20250004',
        firstName: 'Sneha',
        lastName: 'Patel',
        email: 'sneha@example.com',
        phone: '9876543213',
        dateOfBirth: new Date('2003-03-28'),
        category: 'General',
        entryType: 'Lateral',
        quotaType: 'KCET',
        program: programs[1]._id,
        academicYear: academicYears[1]._id,
        marks: 90.0,
        documentStatus: 'Verified',
        field1: 'Extra Data 4'
      },
      {
        applicationNumber: 'APP20250005',
        firstName: 'Vikram',
        lastName: 'Singh',
        email: 'vikram@example.com',
        phone: '9876543214',
        dateOfBirth: new Date('2003-07-05'),
        category: 'ST',
        entryType: 'Regular',
        quotaType: 'COMEDK',
        program: programs[2]._id,
        academicYear: academicYears[1]._id,
        marks: 87.5,
        documentStatus: 'Verified',
        field1: 'Extra Data 5'
      }
    ]);

    console.log('✓ Created Applicants');

    console.log('✅ Database seeded successfully!');
    console.log('\n📋 Demo Credentials:');
    console.log('├─ Admin: admin@example.com / password');
    console.log('├─ Officer: officer@example.com / password');
    console.log('└─ Management: management@example.com / password');
    console.log('\n🚀 Start server with: npm start\n');

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Seeding Error:', error.message);
    console.error('\n📋 TROUBLESHOOTING:');
    console.error('   1. Make sure MongoDB is accessible');
    console.error('   2. Check your connection string in .env file');
    console.error('   3. For MongoDB Atlas:');
    console.error('      - Create account at: https://www.mongodb.com/cloud/atlas');
    console.error('      - Create a free cluster');
    console.error('      - Get connection string');
    console.error('      - Update MONGODB_URI in .env');
    console.error('   4. For Local MongoDB:');
    console.error('      - Install from: https://www.mongodb.com/try/download/community');
    console.error('      - Ensure MongoDB service is running');
    process.exit(1);
  }
};

seedData();
