// Authentication Middleware
const isAuthenticated = (req, res, next) => {
  if (!req.session.userId) {
    return res.redirect('/login');
  }
  next();
};

// Role-based Authorization Middleware
const requireRole = (allowedRoles) => {
  return (req, res, next) => {
    if (!req.session.userId) {
      return res.redirect('/login');
    }

    if (!allowedRoles.includes(req.session.role)) {
      return res.status(403).render('error', {
        message: 'Access Denied: You do not have permission to access this resource.',
        user: req.session
      });
    }
    next();
  };
};

module.exports = {
  isAuthenticated,
  requireRole
};
