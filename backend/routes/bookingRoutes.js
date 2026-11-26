const router = require('express').Router();
const validation = require('../middleware/bookingValidation');
const controller = require('../controllers/bookingController');
router.get('/api/availability', validation.validate, validation.checkAvailability, controller.availability);
router.post('/booking', validation.validate, validation.checkAvailability, controller.submit);
router.get('/booking/confirmation', controller.resultPage(true));
router.get('/booking/decline', controller.resultPage(false));
router.get('/api/booking-result', controller.resultData);
module.exports = router;
