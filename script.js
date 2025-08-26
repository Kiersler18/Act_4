const themeBtn = document.getElementById('themeBtn');
const resetBtn = document.getElementById('resetBtn');
const form = document.getElementById('registrationForm');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const message = document.getElementById('message');
const outerDiv = document.getElementById('outerDiv');
const innerBtn = document.getElementById('innerBtn');

// Theme Toggle
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Reset
resetBtn.addEventListener('click', () => {
  form.reset();
  message.textContent = '';
  message.style.color = '';
});

// Form Submission with Validation
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const userVal = username.value.trim();
  const emailVal = email.value.trim();
  const passVal = password.value.trim();

  if (userVal.length < 3) {
    showMessage('Username must be at least 3 characters.', 'red');
  } else if (!emailVal.includes('@')) {
    showMessage('Email must contain "@".', 'red');
  } else if (passVal.length < 6) {
    showMessage('Password must be at least 6 characters.', 'red');
  } else {
    showMessage('Registration successful!', 'green');
  }
});

// Show dynamic message
function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}

// Optional: Real-time validation
username.addEventListener('input', () => {
  if (username.value.length >= 3) username.style.borderColor = 'green';
  else username.style.borderColor = 'red';
});

email.addEventListener('input', () => {
  if (email.value.includes('@')) email.style.borderColor = 'green';
  else email.style.borderColor = 'red';
});

password.addEventListener('input', () => {
  if (password.value.length >= 6) password.style.borderColor = 'green';
  else password.style.borderColor = 'red';
});

// Event Bubbling
outerDiv.addEventListener('click', () => {
  console.log('Div Clicked');
});

// Event Capturing
innerBtn.addEventListener('click', (e) => {
  console.log('Button Clicked');
}, true); // capturing
