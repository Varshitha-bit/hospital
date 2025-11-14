// Doctor SPA navigation
function showPage(page) {
  document.querySelectorAll('.page').forEach((p) => (p.style.display = 'none'));
  document.querySelectorAll('.patient-navbar a').forEach((link) => link.classList.remove('active'));
  document.getElementById(page).style.display = 'block';

  if (['dashboard', 'queue', 'patients', 'notifications', 'profile'].includes(page)) {
    document.getElementById('doctorNav').style.display = '';
    const activeNav = document.querySelector(`[onclick="showPage('${page}')"]`);
    if (activeNav) activeNav.classList.add('active');
  } else {
    document.getElementById('doctorNav').style.display = 'none';
  }
}

// Always show login page first
showPage('login');

// "Login" simulation and profile display
document.getElementById('loginForm').onsubmit = function(e) {
  e.preventDefault();
  // For demo: Set name from "empid" or use default
  const empid = this.empid.value;
  let name = 'Sharma';
  if(empid) { name = empid.replace(/^Dr\.\s*/i, '').split(' ')[0]; }
  document.getElementById('doctorNameDisplay').innerText = name;
  document.getElementById('profileName').value = 'Dr. ' + name;
  showPage('dashboard');
};

// Profile update simulation
function updateProfile() {
  const name = document.getElementById('profileName').value;
  const dept = document.getElementById('profileDept').value;
  const email = document.getElementById('profileEmail').value;
  document.getElementById('doctorNameDisplay').innerText = name.replace(/^Dr\.\s*/i, '').split(' ')[0];
  const msg = document.getElementById('updateMessage');
  msg.innerText = 'Profile updated successfully!';
  msg.style.display = 'block';
}
