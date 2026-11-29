# UH Sugar Land Student Center Web App

**Student:** Derryn Danso Beniako  
**Course:** CIS 2336  
**Phase:** Backend implementation and frontend integration

## Purpose
The website provides a homepage, five FAQs, developer contact, references, and a booking form for five study rooms. Express serves the existing frontend and handles availability and reservations.

## Setup and execution
Install Node.js (18 or newer) and npm. Open the repository folder in VS Code and run:

```sh
cd backend
npm install
npm start
```

Open http://localhost:3000 in a browser. Do not use Live Server for booking tests: the Express server serves both the frontend and backend. Stop the server with Ctrl+C. `npm install` generates `package-lock.json`; commit it, but never commit `node_modules`.

## Structure
- `frontend/`: HTML, CSS, navigation, FAQ, booking form and references; `booking-result.js` displays server feedback.
- `backend/app.js`: Express configuration, parsers, static files and error handling.
- `backend/routes/bookingRoutes.js`: GET and POST routes.
- `backend/controllers/bookingController.js`: availability responses, booking processing and result pages.
- `backend/middleware/bookingValidation.js`: server-side validation and availability checks.
- `backend/models/bookings.js`: temporary JavaScript object holding reservations for five rooms.
- `backend/views/`: confirmation and decline pages.
- `backend/test/`: automated validation and conflict tests.

## Routes
| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/` | Homepage |
| GET | `/api/availability` | Check room, date, startTime, endTime; returns JSON |
| POST | `/booking` | Validate name, email, room, date, startTime, endTime; save if available and redirect with HTTP 303 |
| GET | `/booking/confirmation?id=...` | Serve confirmation page |
| GET | `/booking/decline?id=...` | Serve decline page |
| GET | `/api/booking-result?id=...` | Retrieve result message |

## Validation and storage
Names must contain 2–100 characters. Emails must use uh.edu or a subdomain. Room must be one of the five listed rooms. Dates must be real calendar dates and cannot precede today's Houston date. Times must be valid and end after start. Reservations for the same room and date cannot overlap; adjacent times and different rooms are allowed. A GET availability check does not reserve anything. POST checks again before saving. Reservations and result messages are held in memory and cleared on restart. No database is required; names and emails are validated but not retained.

## Testing
Run `npm test` from `backend/` for automated model and middleware tests. For browser integration testing, start the server and:
1. Open Room Booking. Choose a future date, Study Room A, 10:00–11:00. Check availability; expect available.
2. Enter a name and valid UH email, submit; expect confirmation.
3. Repeat the same reservation; expect decline. Check availability again; expect unavailable.
4. Try 10:30–11:30 in the same room; expect unavailable. Try 11:00–12:00 or a different room; expect available.
5. Try empty fields, non-UH email, past date, and reversed times; expect validation feedback.
6. Verify home, FAQ, mobile menu, references and return links still work.
7. Restart the server; confirm previously reserved times are available again.

## Development and transparency
The references page records Phase 2 AI examples and the Phase 3 AI assistance based on uploaded assignment screenshots and project ZIP. Review that record and add any additional actual prompts used. Use Git to commit real implementation, integration, documentation and testing milestones. The server is a course prototype, not a live UH reservation service.


## Phase 4: Final Implementation and Updates

The frontend and backend were integrated and tested to ensure
that the website functions correctly.

### Final Improvements
- Improved mobile responsiveness and navigation layout.
- Fixed outdated validation messages remaining on the booking form.
- Improved error messages for invalid reservation times.
- Added client-side validation before checking room availability.

### Final Testing Results
- All three automated backend tests passed.
- All five FAQ items expand and collapse correctly.
- All navigation and reference links work correctly.
- All five study rooms were tested for availability.
- Successful, duplicate, and overlapping reservations were tested.
- Invalid emails, past dates, empty fields, and invalid times were tested.
- The Clear Form button resets the form and feedback messages.
- Reservations are cleared when the server restarts.
- Mobile responsiveness was tested.
- No unexpected browser console errors were observed.

The identified issues were corrected and retested successfully.
