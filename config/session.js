const session = require('express-session');

const sessionConfig = {
  secret: 'admission-crm-secret-key-2024',
  resave: false,
  saveUninitialized: true,
  cookie: {
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 // 24 hours
  }
};

module.exports = session(sessionConfig);
