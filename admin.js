function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.patient-navbar a').forEach(link => link.classList.remove('active'));
  document.getElementById(page).style.display = 'block';

  if (['dashboard', 'manageQueue', 'assignPatient', 'analytics', 'notifications', 'profile'].includes(page)) {
    document.getElementById('adminNav').style.display = '';
    const activeNav = document.querySelector(`[onclick="showPage('${page}')"]`);
    if (activeNav) activeNav.classList.add('active');
  } else {
    document.getElementById('adminNav').style.display = 'none';
  }
}

// Show login page at start
showPage('login');

// Login simulation: show dashboard on successful login
document.getElementById('loginForm').onsubmit = function(e) {
  e.preventDefault();
  showPage('dashboard');
};
