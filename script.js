function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
function applyPrice(button) {
  button.textContent = 'Applied ✓';
  button.style.background = 'var(--green)';
  button.disabled = true;
  showToast('Suggested weekday price of ₹4,200 applied to this demo listing.');
}
