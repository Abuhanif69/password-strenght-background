const password = document.getElementById('password');
const background = document.getElementById('background');
const strengthText = document.getElementById('strengthText');
const strengthBar = document.getElementById('strengthBar');
const togglePassword = document.getElementById('togglePassword');

const ruleLength = document.getElementById('rule-length');
const ruleUpper = document.getElementById('rule-upper');
const ruleNumber = document.getElementById('rule-number');
const ruleSymbol = document.getElementById('rule-symbol');

password.addEventListener('input', () => {
  const value = password.value;
  const length = value.length;

  // ✅ Blur (clamped)
  const blurValue = Math.max(0, 20 - length * 2);
  background.style.filter = `blur(${blurValue}px)`;

  let score = 0;

  // Rules
  if (length >= 8) {
    score++;
    ruleLength.textContent = '✅ At least 8 characters';
  } else {
    ruleLength.textContent = '❌ At least 8 characters';
  }

  if (/[A-Z]/.test(value)) {
    score++;
    ruleUpper.textContent = '✅ One uppercase letter';
  } else {
    ruleUpper.textContent = '❌ One uppercase letter';
  }

  if (/[0-9]/.test(value)) {
    score++;
    ruleNumber.textContent = '✅ One number';
  } else {
    ruleNumber.textContent = '❌ One number';
  }

  if (/[^A-Za-z0-9]/.test(value)) {
    score++;
    ruleSymbol.textContent = '✅ One symbol';
  } else {
    ruleSymbol.textContent = '❌ One symbol';
  }

  // Strength UI
  const percent = (score / 4) * 100;
  strengthBar.style.width = percent + '%';

  if (score <= 1) {
    strengthText.textContent = 'Weak Password';
    strengthText.style.color = 'red';
    strengthBar.style.background = 'red';
  } else if (score === 2 || score === 3) {
    strengthText.textContent = 'Medium Password';
    strengthText.style.color = 'orange';
    strengthBar.style.background = 'orange';
  } else {
    strengthText.textContent = 'Strong Password';
    strengthText.style.color = 'green';
    strengthBar.style.background = 'green';
  }
});

// Show / Hide Password
togglePassword.addEventListener('click', () => {
  const type =
    password.getAttribute('type') === 'password' ? 'text' : 'password';
  password.setAttribute('type', type);
  togglePassword.textContent = type === 'password' ? 'Show' : 'Hide';
});
