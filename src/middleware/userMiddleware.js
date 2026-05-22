const requireAuth = (req, res, next) => {
  if (!req.session.user) {
    req.session.returnTo = req.originalUrl;
    req.flash('error', 'Vui lòng đăng nhập để tiếp tục');
    return res.redirect('/users/login');
  }
  req.user = req.session.user;
  next();
};

const redirectIfAuthenticated = (req, res, next) => {
  if (req.session.user) {
    return res.redirect('/deadlines');
  }
  next();
};

const setUserLocals = (req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
};

module.exports = {
  requireAuth,
  redirectIfAuthenticated,
  setUserLocals
};