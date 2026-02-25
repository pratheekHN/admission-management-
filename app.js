const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
require('dotenv').config();
const connectDB = require('./config/database');
const sessionConfig = require('./config/session');

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const masterRoutes = require('./routes/master');
const seatMatrixRoutes = require('./routes/seatMatrix');
const applicantRoutes = require('./routes/applicants');
const admissionRoutes = require('./routes/admissions');

const { isAuthenticated } = require('./middleware/auth');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(sessionConfig);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// Request Logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  if (req.session.userId) {
    return res.redirect('/dashboard');
  }
  res.render('index');
});

// Auth Routes
app.use('/auth', authRoutes);

// Protected Routes
app.use('/dashboard', isAuthenticated, dashboardRoutes);
app.use('/institutions', isAuthenticated, masterRoutes);
app.use('/campuses', isAuthenticated, masterRoutes);
app.use('/departments', isAuthenticated, masterRoutes);
app.use('/programs', isAuthenticated, masterRoutes);
app.use('/academic-years', isAuthenticated, masterRoutes);
app.use('/seat-matrix', isAuthenticated, seatMatrixRoutes);
app.use('/applicants', isAuthenticated, applicantRoutes);
app.use('/admissions', isAuthenticated, admissionRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).render('error', {
    message: 'Page not found',
    user: req.session
  });
});

// Error Handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('error', {
    message: 'An error occurred: ' + err.message,
    user: req.session
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════╗
  ║  Admission Management & CRM System        ║
  ║  Version: 1.0.0 - Production Ready        ║
  ║  Server running on http://localhost:${PORT}  ║
  ║                                           ║
  ║  📋 Login with demo credentials:          ║
  ║  • Admin: admin@example.com               ║
  ║  • Officer: officer@example.com           ║
  ║  • Manager: management@example.com        ║
  ║  • Password: password                     ║
  ║                                           ║
  ║  🔗 Open http://localhost:${PORT} in browser    ║
  ╚═══════════════════════════════════════════╝
  `);
});
