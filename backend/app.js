const express = require('express');
const path = require('path');
const bookingRoutes = require('./routes/bookingRoutes');
const app = express();

// Parse browser form submissions and JSON requests before routing.
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(bookingRoutes);
app.use(express.static(path.join(__dirname, '../frontend')));
app.use(function (err, req, res, next) {
  if (res.headersSent) return next(err);
  res.status(err.status || 500).send('Unable to process the request. Please try again.');
});
if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, function () { console.log('Student Center: http://localhost:' + port); });
}
module.exports = app;
