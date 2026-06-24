function requireAuth(req, res, next) {
  if (!req.session.user) {
    return res.redirect('/auth/login?error=Please login first');
  }
  next();
}

function redirectIfAuth(req, res, next) {
  if (req.session.user) {
    return res.redirect('/auth/profile');
  }
  next();
}

module.exports = { requireAuth, redirectIfAuth };
