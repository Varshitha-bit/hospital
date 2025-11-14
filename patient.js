function showPage(page) {
  // Hide all pages
  document.querySelectorAll('.page').forEach((p) => (p.style.display = 'none'));
  // Remove active class from all nav links
  document.querySelectorAll('.patient-navbar a').forEach((link) => link.classList.remove('active'));

  // Show relevant page
  document.getElementById(page).style.display = 'block';

  // Only show navigation bar when dashboard or later is visible
  if (['dashboard', 'bookAppointment', 'queueStatus', 'myAppointments', 'notifications', 'profile'].includes(page)) {
    document.getElementById('patientNav').style.display = '';
    // Mark nav link as active (if not coming directly from login/register)
    const activeNav = document.querySelector(`[onclick="showPage('${page}')"]`);
    if (activeNav) activeNav.classList.add('active');
  } else {
    document.getElementById('patientNav').style.display = 'none';
  }
}

// Show just Patient Role selection as default
showPage('roleWelcome');

// Store and display patient name (simulate login/registration flow)
function fakeLogin(name) {
  localStorage.setItem('patientName', name);
  document.getElementById('patientNameDisplay').innerText = name;
}

// Registration logic
document.getElementById('registerForm').onsubmit = function(e) {
  e.preventDefault();
  const name = this.name.value;
  const email = this.email.value;
  const pass = this.password.value;
  fakeLogin(name);
  document.getElementById('profileName').value = name;
  document.getElementById('profileEmail').value = email;
  showPage('dashboard');
};

// Login logic
document.getElementById('loginForm').onsubmit = function(e) {
  e.preventDefault();
  // Just a demo: assume success, show dashboard and reuse localStorage name if present
  var name = localStorage.getItem('patientName') || 'John Doe';
  document.getElementById('patientNameDisplay').innerText = name;
  document.getElementById('profileName').value = name;
  showPage('dashboard');
};

// Appointment booking logic
document.getElementById('appointmentForm').onsubmit = function(e) {
  e.preventDefault();
  const reason = this.reason.value;
  const department = this.department.value;
  const doctor = this.doctor.value;
  const tokenNumber = Math.floor(Math.random() * 1000) + 1;
  const confirmation = document.getElementById('bookingConfirmation');
  confirmation.innerHTML = `Appointment booked! Your token number is <b>${tokenNumber}</b>.`;
  confirmation.style.display = 'block';
  setTimeout(() => {
    showPage('queueStatus');
  }, 2000);
  this.reset();
  var ul = document.getElementById('appointmentList');
  var li = document.createElement('li');
  li.appendChild(document.createTextNode(`${department} - ${doctor} - Status: Scheduled - Reason: ${reason}`));
  ul.appendChild(li);
};

// Turn alert
function notifyTurn() {
  document.getElementById('turnNotification').style.display = 'block';
}

// Profile update
function updateProfile() {
  var name = document.getElementById('profileName').value;
  var email = document.getElementById('profileEmail').value;
  localStorage.setItem('patientName', name);
  const msg = document.getElementById('updateMessage');
  msg.innerText = 'Profile updated successfully!';
  msg.style.display = 'block';
  document.getElementById('patientNameDisplay').innerText = name;
}
