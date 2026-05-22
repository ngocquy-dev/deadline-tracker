const notFound = (req, res, next) => {
  const error = new Error(`Không tìm thấy trang - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  const acceptHeader = req.headers.accept || '';
  if (acceptHeader.includes('application/json')) {
    return res.json({
      message: err.message,
      stack: process.env.NODE_ENV === 'production' ? null : err.stack,
    });
  }

  const htmlFallback = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="UTF-8"><title>Lỗi ${statusCode}</title></head>
    <body style="font-family: sans-serif; text-align: center; padding-top: 50px;">
      <h1>Lỗi ${statusCode}</h1>
      <p>${err.message}</p>
      <a href="/">Về trang chủ</a>
    </body>
    </html>
  `;

  try {
    res.render('error', {
      message: err.message,
      error: process.env.NODE_ENV === 'production' ? {} : err,
      user: req.session?.user || null
    });
  } catch (renderErr) {
    res.send(htmlFallback);
  }
};

module.exports = { notFound, errorHandler };