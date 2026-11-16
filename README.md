# UH Sugar Land Student Center Web App

**Student:** Derryn Danso Beniako  
**Course:** CIS 2336  
**Phase:** Front-End Implementation

## Project purpose

This project implements the front-end portion of a proposed UH Sugar Land Student Center website. The interface is designed for students who need fast access to room-booking information, five practical FAQs, and clear student-center information.

## Front-end requirements implemented

- Responsive homepage with a dynamic JavaScript navigation menu
- Developer Contact section with student name and UH email
- FAQ page with five JavaScript collapsible items
- Room Booking page with five rooms
- Client-side validation for name, UH email, room, date, start time, and end time
- Clear availability note explaining that final room availability will be handled by the backend phase
- References page containing sources, image credit, course references, and AI-assistance prompts
- Original local SVG multimedia illustration
- Responsive CSS based on the Phase 1 UH-inspired palette

## Project structure

```text
CIS2336-FA26-project-DerrynBeniako/
├── frontend/
│   ├── index.html
│   ├── FAQ.html
│   ├── roombooking.html
│   ├── reference.html
│   ├── styles.css
│   ├── script.js
│   └── student-center.svg
├── backend/
│   └── app.js
├── .gitignore
└── README.md
```

## How to test the front end

### Option 1: VS Code Live Server

1. Open the project folder in VS Code.
2. Open `frontend/index.html`.
3. Use **Go Live** / Live Server.
4. Test the navigation links, mobile menu, FAQ accordions, and booking-form validation.

### Option 2: Open directly in a browser

Open `frontend/index.html` in a web browser. All current front-end files use relative paths and work without a backend server.

## Front-end test checklist

- Resize the browser to confirm the navigation collapses into a menu on smaller screens.
- Open and close all five FAQ items.
- Submit an empty booking form and verify validation messages appear.
- Enter a non-UH email and verify the email validation message appears.
- Enter an end time earlier than the start time and verify the time validation message appears.
- Complete valid fields and verify the front-end confirmation message appears.
- Navigate among Home, FAQ, Room Booking, and References using both header and footer links.

## Backend status

The backend file remains a starter placeholder for the next project phase. Node.js/Express availability checking and GET/POST request handling will be implemented during the server-side development phase.
