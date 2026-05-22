const User = require('../models/User');
const { registerSchema, loginSchema } = require('../helpers/joi_helpers');

exports.getRegister = (req, res) => res.render('users/register', { error: null, layout: false });

exports.postRegister = async (req, res) => {
  try {
    const { error, value } = registerSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errorMsg = error.details.map(d => d.message).join(', ');
      return res.render('users/register', { error: errorMsg, layout: false });
    }
    const { username, email, password } = value;
    const user = await User.create({ username, email, password });
    req.session.user = { id: user._id, username: user.username };
    req.flash('success', 'Đăng ký thành công!');
    res.redirect('/deadlines');
  } catch (err) {
    console.error('Lỗi đăng ký:', err);
    let errorMsg = 'Đăng ký thất bại!';
    if (err.code === 11000) {
      errorMsg = 'Email hoặc username đã tồn tại!';
    } else if (err.name === 'ValidationError') {
      errorMsg = Object.values(err.errors).map(e => e.message).join(', ');
    } else {
      errorMsg = err.message;
    }
    res.render('users/register', { error: errorMsg, layout: false });
  }
};

exports.getLogin = (req, res) => res.render('users/login', { error: null, layout: false });

exports.postLogin = async (req, res) => {
  try {
    const { error, value } = loginSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errorMsg = error.details.map(d => d.message).join(', ');
      return res.render('users/login', { error: errorMsg, layout: false });
    }
    const { email, password } = value;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.render('users/login', { error: 'Sai email hoặc mật khẩu!', layout: false });
    }
    req.session.user = { id: user._id, username: user.username };
    const returnTo = req.session.returnTo || '/deadlines';
    delete req.session.returnTo;
    res.redirect(returnTo);
  } catch (err) {
    console.error(err);
    res.render('users/login', { error: 'Đã xảy ra lỗi!', layout: false });
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
};