document.addEventListener("DOMContentLoaded", function () {
  setupMobileNavigation();
  setupFaqItems();
  setupBookingForm();
  setFooterYear();
});

function setupMobileNavigation() {
  var button = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");

  if (!button || !nav) {
    return;
  }

  button.addEventListener("click", function () {
    var isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    button.textContent = isOpen ? "Close" : "Menu";
  });
}

function setupFaqItems() {
  var questions = document.querySelectorAll(".faq-question");

  for (var i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function () {
      var item = this.parentElement;
      var isOpen = item.classList.toggle("open");
      this.setAttribute("aria-expanded", isOpen ? "true" : "false");

      var symbol = this.querySelector(".faq-symbol");
      if (symbol) {
        symbol.textContent = isOpen ? "−" : "+";
      }
    });
  }
}

function setupBookingForm() {
  var form = document.getElementById("bookingForm");
  if (!form) {
    return;
  }

  var dateInput = document.getElementById("date");
  if (dateInput) {
    var today = new Date();
    var month = String(today.getMonth() + 1).padStart(2, "0");
    var day = String(today.getDate()).padStart(2, "0");
    dateInput.min = today.getFullYear() + "-" + month + "-" + day;
  }

  form.addEventListener("submit", function (event) {
    clearErrors();

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var room = document.getElementById("room").value;
    var date = document.getElementById("date").value;
    var startTime = document.getElementById("startTime").value;
    var endTime = document.getElementById("endTime").value;
    var valid = true;

    if (name.length < 2) {
      showError("name", "Enter your full name.");
      valid = false;
    }

    if (!isValidUhEmail(email)) {
      showError("email", "Enter a valid UH email address.");
      valid = false;
    }

    if (room === "") {
      showError("room", "Choose one of the five rooms.");
      valid = false;
    }

    if (date === "") {
      showError("date", "Choose a reservation date.");
      valid = false;
    }

    if (startTime === "") {
      showError("startTime", "Choose a start time.");
      valid = false;
    }

    if (endTime === "") {
      showError("endTime", "Choose an end time.");
      valid = false;
    }

    if (startTime !== "" && endTime !== "" && endTime <= startTime) {
      showError("endTime", "End time must be later than start time.");
      valid = false;
    }

    if (!valid) {
      event.preventDefault();
      showFeedback("Please correct the highlighted fields before checking availability.", "error");
      return;
    }

    // Valid forms continue to the server using a normal POST request.
  });

 
  document.getElementById("checkAvailability").addEventListener("click", async function () {
    clearErrors();

    var room = document.getElementById("room").value;
    var date = document.getElementById("date").value;
    var startTime = document.getElementById("startTime").value;
    var endTime = document.getElementById("endTime").value;
    var valid = true;

    if (room === "") {
      showError("room", "Choose one of the five rooms.");
      valid = false;
    }

    if (date === "") {
      showError("date", "Choose a reservation date.");
      valid = false;
    } else if (date < dateInput.min) {
      showError("date", "Choose a date that is not in the past.");
      valid = false;
    }

    if (startTime === "") {
      showError("startTime", "Choose a start time.");
      valid = false;
    }

    if (endTime === "") {
      showError("endTime", "Choose an end time.");
      valid = false;
    } else if (startTime !== "" && endTime <= startTime) {
      showError("endTime", "End time must be later than start time.");
      valid = false;
    }

    if (!valid) {
      showFeedback("Please correct the highlighted fields before checking availability.", "error");
      return;
    }

    var query = new URLSearchParams();
    query.set("room", room);
    query.set("date", date);
    query.set("startTime", startTime);
    query.set("endTime", endTime);

    try {
      var response = await fetch("/api/availability?" + query.toString());
      var result = await response.json();
      showFeedback(result.message, result.available ? "success" : "error");
    } catch (error) {
      showFeedback("Cannot reach the booking server. Start the Node.js server and try again.", "error");
    }
  });


  form.addEventListener("reset", function () {
    window.setTimeout(function () {
      clearErrors();
      var feedback = document.getElementById("bookingFeedback");
      feedback.className = "feedback";
      feedback.textContent = "";
    }, 0);
  });
}

function isValidUhEmail(email) {
  if (email.indexOf("@") === -1) {
    return false;
  }

  var parts = email.split("@");
  if (parts.length !== 2 || parts[0] === "" || parts[1] === "") {
    return false;
  }

  return /^[^\s@]+@(?:[a-z0-9-]+\.)*uh\.edu$/i.test(email);
}

function showError(fieldId, message) {
  var field = document.getElementById(fieldId);
  var error = document.getElementById(fieldId + "Error");
  if (field) {
    field.setAttribute("aria-invalid", "true");
  }
  if (error) {
    error.textContent = message;
  }
}

function clearErrors() {
  var fields = document.querySelectorAll("[aria-invalid='true']");
  for (var i = 0; i < fields.length; i++) {
    fields[i].removeAttribute("aria-invalid");
  }

  var errors = document.querySelectorAll(".field-error");
  for (var j = 0; j < errors.length; j++) {
    errors[j].textContent = "";
  }
}

function showFeedback(message, type) {
  var feedback = document.getElementById("bookingFeedback");
  if (!feedback) {
    return;
  }

  feedback.textContent = message;
  feedback.className = "feedback show " + type;
}

function setFooterYear() {
  var yearElements = document.querySelectorAll(".current-year");
  var year = new Date().getFullYear();
  for (var i = 0; i < yearElements.length; i++) {
    yearElements[i].textContent = year;
  }
}
