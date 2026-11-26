const path = require('path');
const bookings = require('../models/bookings');
const results = new Map();
const { randomUUID } = require('crypto');
function availability(req, res) {
  if (req.bookingErrors.length) return res.status(400).json({ available: false, message: req.bookingErrors.join(' ') });
  res.json({ available: req.available, message: req.available ? 'This room is available.' : 'This room is already booked for part or all of that time.' });
}
function submit(req, res) {
  const accepted = req.available;
  if (accepted) bookings.reserve(req.booking);
  const id = randomUUID();
  // Store only result details, not names or email addresses.
  results.set(id, { accepted, message: accepted ? req.booking.room + ' reserved on ' + req.booking.date + ' from ' + req.booking.startTime + ' to ' + req.booking.endTime + '.' : req.bookingErrors.join(' ') || 'This room is already booked for the selected time. Choose another room or time.' });
  res.redirect(303, '/booking/' + (accepted ? 'confirmation' : 'decline') + '?id=' + id);
}
function resultPage(accepted) {
  return function (req, res) {
    const result = results.get(req.query.id);
    if (!result || result.accepted !== accepted) return res.status(404).send('Booking result not found. Return to /roombooking.html.');
    res.sendFile(path.join(__dirname, '../views', accepted ? 'confirmation.html' : 'decline.html'));
  };
}
function resultData(req, res) {
  const result = results.get(req.query.id);
  if (!result) return res.status(404).json({ message: 'Booking result not found.' });
  res.json(result);
}
module.exports = { availability, submit, resultPage, resultData };
