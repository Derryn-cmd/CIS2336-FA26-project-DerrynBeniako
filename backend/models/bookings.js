// In-memory storage: reservations are cleared when the server restarts.
const bookings = {
  'Study Room A': [], 'Study Room B': [], 'Study Room C': [],
  'Study Room D': [], 'Study Room E': []
};
function isRoom(room) {
  return Object.prototype.hasOwnProperty.call(bookings, room);
}
function isAvailable(data) {
  if (!isRoom(data.room)) return false;
  return !bookings[data.room].some(function (booking) {
    return booking.date === data.date && data.startTime < booking.endTime && data.endTime > booking.startTime;
  });
}
function reserve(data) {
  bookings[data.room].push({ date: data.date, startTime: data.startTime, endTime: data.endTime });
}
module.exports = { isRoom, isAvailable, reserve };
