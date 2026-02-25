<<<<<<< HEAD
# Admission Management & CRM System

A complete, production-ready web-based Admission Management & Customer Relationship Management (CRM) system built with Node.js, Express, MongoDB, and EJS.

## 🎯 Features

### Master Setup Management
- Institution management
- Campus & Department setup
- Academic Program configuration
- Academic Year management
- Entry Type, Course Type, and Admission Mode setup

### Seat Matrix & Quotas
- Define total intake per program
- Configure quotas: KCET, COMEDK, Management
- Validate quota allocation (total must equal intake)
- Real-time seat counter with availability check
- Block allocation when quota is full
- Optional supernumerary seats
- Institution-level seat cap

### Applicant Management
- Create and manage applicants with up to 15 custom fields
- Track applicant information:
  - Category (General, SC, ST, OBC, Others)
  - Entry Type (Regular, Lateral)
  - Quota Type
  - Document Status (Pending, Submitted, Verified)
  - Marks and other details

### Seat Allocation
- Government Flow: Enter allotment number, select quota, verify availability, lock seat
- Management Flow: Create applicant manually, allocate seat if available
- Prevent overbooking with real-time validation
- Immutable admission numbers

### Admission Confirmation
- Unique admission number generation
- Format: `INST/YYYY/COURSE/PROGRAM/QUOTA/0001`
- Fee status tracking (Pending/Paid)
- Seat confirmation only when fee is paid
- Immutable admission records

### Dashboard & Analytics
- Total intake vs. admitted students
- Quota-wise seat allocation status
- Remaining seats tracking
- Pending documents count
- Fee pending list
- Real-time seat counter updates

### Authentication & Authorization
- Role-based access control:
  - **Admin**: Full system access, master setup, seat matrix management
  - **Admission Officer**: Applicant management, seat allocation, admission confirmation
  - **Management View Only**: Read-only access to reports and dashboard
- Secure password hashing with bcryptjs
- Session management

## 🏗️ Architecture

### MVC Structure
```
admission-crm/
├── app.js                    # Main application entry point
├── package.json             # Dependencies
├── config/                  # Configuration files
│   ├── database.js         # MongoDB connection
│   └── session.js          # Session configuration
├── models/                 # MongoDB Schemas
│   ├── User.js
│   ├── Institution.js
│   ├── Campus.js
│   ├── Department.js
│   ├── Program.js
│   ├── AcademicYear.js
│   ├── SeatMatrix.js
│   ├── Applicant.js
│   └── Admission.js
├── controllers/            # Business Logic
│   ├── authController.js
│   ├── masterController.js
│   ├── seatMatrixController.js
│   ├── applicantController.js
│   ├── admissionController.js
│   └── dashboardController.js
├── routes/                 # Route Definitions
│   ├── auth.js
│   ├── master.js
│   ├── seatMatrix.js
│   ├── applicants.js
│   ├── admissions.js
│   └── dashboard.js
├── middleware/             # Custom Middleware
│   └── auth.js            # Authentication & Authorization
├── views/                 # EJS Templates
│   ├── index.ejs
│   ├── dashboard.ejs
│   ├── error.ejs
│   ├── reports.ejs
│   ├── auth/
│   │   ├── login.ejs
│   │   └── register.ejs
│   ├── master/
│   │   ├── institutions.ejs
│   │   ├── campuses.ejs
│   │   ├── departments.ejs
│   │   ├── programs.ejs
│   │   └── academicYears.ejs
│   ├── seat-matrix/
│   │   └── list.ejs
│   ├── applicants/
│   │   ├── list.ejs
│   │   ├── create.ejs
│   │   └── detail.ejs
│   ├── admissions/
│   │   ├── list.ejs
│   │   ├── allocate.ejs
│   │   └── detail.ejs
│   └── partials/
│       └── navbar.ejs
├── public/                # Static Assets
├── seeds/                 # Seed Data
│   └── seedData.js
└── README.md
```

## 🔧 Prerequisites

- Node.js (v14+)
- MongoDB (Local or Atlas)
- npm or yarn

## 📦 Installation & Setup

### Step 1: Clone/Extract Project
```bash
cd admission-crm
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Ensure MongoDB is Running
```bash
# For Windows with local MongoDB
mongod

# Or use MongoDB Atlas cloud service
```

### Step 4: Seed the Database
```bash
npm run seed
```

This will populate the database with:
- Demo users (Admin, Admission Officer, Management View Only)
- 2 sample institutions
- 3 sample campuses
- 4 sample departments
- 5 sample programs
- 3 academic years
- 3 seat matrices
- 5 sample applicants

### Step 5: Start the Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

Server will run on: **http://localhost:3000**

## 🚀 Usage & Workflow

### 1. Login
- Open http://localhost:3000
- Login with demo credentials:
  - **Admin**: admin@example.com / password
  - **Officer**: officer@example.com / password
  - **Management**: management@example.com / password

### 2. Admin Setup (Admin Role)
1. Navigate to **Master Setup** → Setup institutions, campuses, departments, programs
2. Set up **Academic Years** and mark one as active
3. Create **Seat Matrix** for programs:
   - Select program and year
   - Define quota distribution (KCET, COMEDK, Management)
   - Total must equal program intake

### 3. Applicant Registration (Admission Officer)
1. Go to **Applicants** → **Add Applicant**
2. Fill in applicant details:
   - Personal information
   - Category, Entry Type, Quota Type
   - Academic details (marks, documents)
   - Optional custom fields (up to 10)
3. Document status can be updated: Pending → Submitted → Verified

### 4. Seat Allocation (Admission Officer)
1. Go to **Admissions** → **Allocate Seat**
2. Select applicant and program
3. Choose quota type (system validates availability)
4. System automatically generates unique admission number
5. Seat counter updates in real-time

### 5. Admission Confirmation (Admission Officer)
1. Go to **Admissions** list
2. Click on an admission record
3. Mark fee as paid
4. Click "Confirm Admission" - seat is now confirmed

### 6. Dashboard Analytics (All Roles)
- View intake vs. admitted students
- Track quota-wise seat allocation
- Monitor pending documents
- View fee pending list
- Real-time seat availability

### 7. Reports (All Roles)
- Quota-wise admission reports
- Fee status tracking
- Applicant distribution

## 📊 Database Models

### User
- Name, Email, Password (hashed)
- Role-based access
- Institution assignment

### Institution
- Code, Name, Location
- Supernumerary seats cap

### SeatMatrix
- Program & Academic Year reference
- Quota breakdown (KCET, COMEDK, Management)
- Filled/Total tracking
- Supernumerary seats

### Admission
- Immutable admission number
- Applicant & Program reference
- Quota type & allotment number
- Status: Allocated, Confirmed, Rejected, Withdrawn
- Fee status: Pending, Paid
- Seat confirmation flag

### Applicant
- Personal information
- Category & Entry Type
- 10 custom fields
- Document status tracking

## ✅ Validation Rules

1. **Seat Matrix Quota**: Total quota must equal program intake
2. **Quota Fullness**: System blocks allocation when quota is full
3. **No Overbooking**: Real-time validation prevents exceeding seats
4. **Admission Uniqueness**: One applicant = one admission record
5. **Fee Requirement**: Seat confirmed only when fee is paid
6. **Immutable Admission Number**: Cannot be changed after generation

## 🎨 UI Features

- **Bootstrap 5**: Responsive design
- **Color-coded Badges**: Status indicators
- **Progress Bars**: Seat utilization visualization
- **Role-based Navigation**: Menu changes based on user role
- **Real-time Validation**: Immediate feedback on forms
- **Responsive Tables**: Mobile-friendly data display

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **Session Management**: Secure session handling
- **Role-based Access Control**: Middleware-level authorization
- **Input Validation**: Form validation on client and server
- **CSRF Protection**: Session-based security
- **Immutable Records**: Critical fields cannot be modified

## 📝 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/logout` - User logout

### Master Setup
- `GET /institutions` - List institutions
- `POST /institutions` - Create institution
- `GET /campuses` - List campuses
- `POST /campuses` - Create campus
- Similar endpoints for departments, programs, academic years

### Seat Matrix
- `GET /seat-matrix` - List seat matrices
- `POST /seat-matrix` - Create seat matrix
- `POST /seat-matrix/check-availability` - Check seat availability

### Applicants
- `GET /applicants` - List applicants
- `POST /applicants` - Create applicant
- `GET /applicants/:id` - Get applicant details
- `PUT /applicants/:id` - Update applicant

### Admissions
- `GET /admissions` - List admissions
- `POST /admissions/allocate` - Allocate seat
- `POST /admissions/confirm` - Confirm admission
- `GET /admissions/:id` - Get admission details

### Dashboard
- `GET /dashboard` - Main dashboard
- `GET /dashboard/reports` - Reports view

## 🧪 Testing

### Manual Testing Scenarios

1. **Create Seat Matrix with Invalid Quota**
   - Navigate to Seat Matrix
   - Try to create with quota sum ≠ program intake
   - Should show validation error

2. **Allocate Seat when Quota Full**
   - Fill all seats in a quota
   - Try to allocate another applicant
   - Should show "quota full" error

3. **Confirm Admission without Payment**
   - Click "Confirm" on an unpaid admission
   - Should only confirm when fee status is "Paid"

4. **Test Role-based Access**
   - Login as different roles
   - Check menu visibility
   - Verify unauthorized access is blocked

## 🚀 Deployment

### For Production:

1. **Environment Variables** (.env file)
```env
NODE_ENV=production
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=your_secure_session_secret
PORT=3000
```

2. **Database**
- Use MongoDB Atlas for cloud hosting

3. **Server Hosting**
- Deploy on Heroku, AWS, DigitalOcean, or similar

4. **Security**
- Enable HTTPS
- Set secure cookie flags
- Configure CORS if needed

## 📋 System Requirements

### Functional Requirements Met
✅ Master Setup (8 modules)
✅ Seat Matrix with quota management
✅ Applicant management with 10+ custom fields
✅ Government & Management admission flows
✅ Admission number generation (immutable)
✅ Fee status tracking
✅ Dashboard with real-time analytics
✅ Role-based authentication
✅ No overbooking prevention
✅ Real-time seat counter

### Technical Requirements Met
✅ Node.js + Express backend
✅ MongoDB with Mongoose ODM
✅ EJS templating
✅ Bootstrap 5 responsive UI
✅ MVC architecture
✅ Proper validation
✅ Session management
✅ Password hashing
✅ Production-ready code

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: Could not connect to MongoDB
```
**Solution**: Ensure MongoDB is running and accessible

### Port Already in Use
```
Error: Port 3000 is already in use
```
**Solution**: Change PORT in app.js or kill process using port 3000

### Session Not Persisting
```
Error: Not authorized to access resource
```
**Solution**: Restart server, clear browser cache

## 📞 Support

For issues or questions, check:
1. Console error messages
2. Database connection status
3. User session status
4. Browser console for JavaScript errors

## 📄 License

MIT License - Free to use and modify

## 👥 Author

Created as a comprehensive admission management solution.

---

**Version**: 1.0.0  
**Last Updated**: February 2025  
**Status**: Production Ready ✅
=======
# admission-management-
A web-based system to manage program setup, seat quotas, applicant processing, seat allocation with quota validation, admission confirmation, fee tracking, and dashboard monitoring — ensuring no seat overbooking and real-time quota control.
>>>>>>> e9e2da9bbc54b90e3f0fd23537c0fd77e818430f
