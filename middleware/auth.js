function requireLogin(req, res, next) {
  if (!req.session.user) {
    req.flash('error', 'Please log in to access this page.');
    return res.redirect('/auth/login?next=' + encodeURIComponent(req.originalUrl));
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session.user || req.session.user.role !== 'admin') {
    req.flash('error', 'Admin access required.');
    return res.redirect('/');
  }
  next();
}

module.exports = { requireLogin, requireAdmin };