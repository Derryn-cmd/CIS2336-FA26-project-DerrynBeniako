const { test } = require('node:test');
const assert = require('node:assert/strict');
const model = require('../models/bookings');
const middleware = require('../middleware/bookingValidation');
const data = { name:'Test Student', email:'student@cougarnet.uh.edu', room:'Study Room A', date:'2099-12-01', startTime:'10:00', endTime:'11:00' };
test('overlapping bookings are declined; adjacent slots and other rooms remain available', function () {
  assert.equal(model.isAvailable(data), true);
  model.reserve(data);
  assert.equal(model.isAvailable(data), false);
  assert.equal(model.isAvailable({...data, startTime:'10:30', endTime:'11:30'}), false);
  assert.equal(model.isAvailable({...data, startTime:'11:00', endTime:'12:00'}), true);
  assert.equal(model.isAvailable({...data, room:'Study Room B'}), true);
});
test('middleware rejects invalid submissions and accepts valid submissions', function () {
  function validate(body) { const req = {method:'POST', body}; middleware.validate(req, {}, function(){}); return req.bookingErrors; }
  assert.equal(validate(data).length, 0);
  assert.ok(validate({...data,email:'a@uh.edu.fake'}).length);
  assert.ok(validate({...data,room:'Unknown'}).length);
  assert.ok(validate({...data,date:'2099-02-30'}).length);
  assert.ok(validate({...data,endTime:'09:00'}).length);
  assert.ok(validate({}).length);
});
test('availability middleware reports conflict for the reserved slot', function () {
  const req = {method:'GET', query:data};
  middleware.validate(req, {}, function(){});
  middleware.checkAvailability(req, {}, function(){});
  assert.equal(req.available, false);
});
