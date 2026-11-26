const bookings = require('../models/bookings');
function validate(req, res, next) {
  const source = req.method === 'GET' ? req.query : (req.body || {});
  const data = {};
  ['name','email','room','date','startTime','endTime'].forEach(function (key) {
    data[key] = typeof source[key] === 'string' ? source[key].trim() : '';
  });
  const errors = [];
  if (req.method === 'POST') {
    if (data.name.length < 2 || data.name.length > 100) errors.push('Enter a full name (2–100 characters).');
    if (!/^[^\s@]+@(?:[a-z0-9-]+\.)*uh\.edu$/i.test(data.email)) errors.push('Enter a valid UH email address.');
  }
  if (!bookings.isRoom(data.room)) errors.push('Choose one of the five rooms.');
  const parsed = new Date(data.date + 'T00:00:00Z');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year:'numeric', month:'2-digit', day:'2-digit' }).format(new Date());
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || isNaN(parsed.getTime()) || parsed.toISOString().slice(0,10) !== data.date || data.date < today) errors.push('Choose a valid date that is not in the past.');
  const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!timePattern.test(data.startTime) || !timePattern.test(data.endTime) || data.endTime <= data.startTime) errors.push('Choose valid times with the end later than the start.');
  req.booking = data;
  req.bookingErrors = errors;
  next();
}
function checkAvailability(req, res, next) {
  req.available = req.bookingErrors.length === 0 && bookings.isAvailable(req.booking);
  next();
}
module.exports = { validate, checkAvailability };
