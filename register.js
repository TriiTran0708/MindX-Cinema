const form = document.getElementById('registerForm');
const fullname = document.getElementById('fullname');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirm = document.getElementById('confirm');
const agree = document.getElementById('agree');
const toast = document.getElementById('toast');

// Toggle show/hide cho từng input password
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    const isPw = input.type === 'password';
    input.type = isPw ? 'text' : 'password';
    btn.innerHTML = isPw
      ? '<i class="fa-regular fa-eye-slash"></i>'
      : '<i class="fa-regular fa-eye"></i>';
  });
});

function setError(name, message) {
  const errEl = document.querySelector(`.error[data-for="${name}"]`);
  if (!errEl) return;
  errEl.textContent = message;
  const field = errEl.closest('.field');
  if (field && message) {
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

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let ok = true;

  if (!fullname.value.trim()) { setError('fullname', 'Vui lòng nhập họ tên'); ok = false; }
  else if (fullname.value.trim().length < 2) { setError('fullname', 'Tên quá ngắn'); ok = false; }

  if (!email.value.trim()) { setError('email', 'Vui lòng nhập email'); ok = false; }
  else if (!emailRegex.test(email.value.trim())) { setError('email', 'Email không hợp lệ'); ok = false; }

  if (!password.value) { setError('password', 'Vui lòng nhập mật khẩu'); ok = false; }
  else if (password.value.length < 6) { setError('password', 'Mật khẩu phải ít nhất 6 ký tự'); ok = false; }

  if (!confirm.value) { setError('confirm', 'Vui lòng xác nhận mật khẩu'); ok = false; }
  else if (confirm.value !== password.value) { setError('confirm', 'Mật khẩu không khớp'); ok = false; }

  if (!agree.checked) { setError('agree', 'Bạn cần đồng ý với điều khoản'); ok = false; }

  if (!ok) return;

  showToast('🎬 Account created! Redirecting...');
  setTimeout(() => (window.location.href = 'login.html'), 1500);
});
