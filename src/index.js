require('dotenv').config();
const express = require('express');
const session = require('express-session');
const methodOverride = require('method-override');
const path = require('path');
const connectDB = require('./config/db');
const ejsMate = require('ejs-mate');
const flash = require('connect-flash');

// Import middleware
const { notFound, errorHandler } = require('./middleware/errorMiddleware');
const { setUserLocals } = require('./middleware/userMiddleware');

const app = express();
app.engine('ejs', ejsMate);
app.set('view engine', 'ejs');

connectDB();

app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));  

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

app.use(flash());

// Middleware gán flash messages và user vào res.locals
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  next();
});
app.use(setUserLocals); // gắn user từ session vào res.locals

// Routes
app.use('/', require('./routes/siteRoutes'));
app.use('/users', require('./routes/userRoutes'));
app.use('/deadlines', require('./routes/deadlineRoutes'));

// Xử lý 404 và lỗi (đặt sau cùng)
app.use(notFound);
app.use(errorHandler);

module.exports = app;