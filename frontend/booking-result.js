document.addEventListener('DOMContentLoaded', async function () {
  var output = document.getElementById('result');
  try {
    var id = new URLSearchParams(window.location.search).get('id');
    var response = await fetch('/api/booking-result?id=' + encodeURIComponent(id));
    var data = await response.json();
    output.textContent = data.message;
  } catch (error) {
    output.textContent = 'Unable to load booking details. Please return to the booking page.';
  }
});
