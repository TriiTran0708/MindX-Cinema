// Validate và xử lý login
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberInput = document.getElementById('remember');
const togglePw = document.querySelector('.toggle-pw');
const toast = document.getElementById('toast');

// Auto-fill email nếu đã tick remember trước đó
window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('mindx_email');
  if (saved) {
    emailInput.value = saved;
    rememberInput.checked = true;
  }
});

// Toggle show/hide password
togglePw.addEventListener('click', () => {
  const isPw = passwordInput.type === 'password';
  passwordInput.type = isPw ? 'text' : 'password';
  togglePw.innerHTML = isPw
    ? '<i class="fa-regular fa-eye-slash"></i>'
    : '<i class="fa-regular fa-eye"></i>';
});

// Helpers
function setError(name, message) {
  const field = document.querySelector(`[name="${name}"]`).closest('.field');
  const errEl = field.querySelector('.error');
  errEl.textContent = message;
  if (message) {
    field.classList.add('shake');
    setTimeout(() => field.classList.remove('shake'), 400);
  }
}
function clearErrors() {
  document.querySelectorAll('.error').forEach(e => (e.textContent = ''));
}
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// Submit
form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let ok = true;

  if (!email) { setError('email', 'Vui lòng nhập email'); ok = false; }
  else if (!emailRegex.test(email)) { setError('email', 'Email không hợp lệ'); ok = false; }

  if (!password) { setError('password', 'Vui lòng nhập mật khẩu'); ok = false; }
  else if (password.length < 6) { setError('password', 'Mật khẩu phải ít nhất 6 ký tự'); ok = false; }

  if (!ok) return;

  // Lưu remember
  if (rememberInput.checked) localStorage.setItem('mindx_email', email);
  else localStorage.removeItem('mindx_email');

  showToast('🎬 Login successful! Welcome back.');
  // window.location.href = 'home.html';
});
