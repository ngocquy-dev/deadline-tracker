exports.getHome = (req, res) => {
  res.render('home', { user: req.session.user || null });
};