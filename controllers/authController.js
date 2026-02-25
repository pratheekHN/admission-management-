const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.registerPage = (req, res) => {
  res.render('auth/register', { user: req.session });
};

exports.register = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm, role } = req.body;

    if (!name || !email || !password || !passwordConfirm) {
      return res.status(400).render('auth/register', {
        message: 'Please provide required fields',
        user: req.session
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).render('auth/register', {
        message: 'Passwords do not match',
        user: req.session
      });
    }

    let user = await User.findOne({ email: email });
    if (user) {
      return res.status(400).render('auth/register', {
        message: 'Email is already in use',
        user: req.session
      });
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: role || 'Admission Officer'
    });

    return res.status(201).render('auth/register', {
      message: 'User created successfully',
      user: req.session
    });
  } catch (error) {
    console.log('Register Error:', error);
    res.status(500).render('auth/register', {
      message: 'An error occurred during registration',
      user: req.session
    });
  }
};

exports.loginPage = (req, res) => {
  res.render('auth/login', { user: req.session });
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render('auth/login', {
        message: 'Please provide email and password',
        user: req.session
      });
    }

    let user = await User.findOne({ email: email });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).render('auth/login', {
        message: 'Email or password is incorrect',
        user: req.session
      });
    }

    req.session.userId = user._id;
    req.session.email = user.email;
    req.session.name = user.name;
    req.session.role = user.role;

    res.status(200).redirect('/dashboard');
  } catch (error) {
    console.log('Login Error:', error);
    res.status(500).render('auth/login', {
      message: 'An error occurred during login',
      user: req.session
    });
  }
};

exports.logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).send('Logout failed');
    }
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
};
