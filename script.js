const $ = (id) => document.getElementById(id);
$('year').textContent = new Date().getFullYear();

$('themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('light');
  const light = document.body.classList.contains('light');
  $('themeToggle').textContent = light ? '☀' : '◐';
  try { localStorage.setItem('ticknedo-theme', light ? 'light' : 'dark'); } catch (_) {}
});
try {
  if (localStorage.getItem('ticknedo-theme') === 'light') {
    document.body.classList.add('light');
    $('themeToggle').textContent = '☀';
  }
} catch (_) {}

$('menuToggle').addEventListener('click', () => $('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(link => link.addEventListener('click', () => $('mainNav').classList.remove('open')));

const dialog = $('accountDialog');
$('accountBtn').addEventListener('click', () => {
  const saved = getProfile();
  if (saved) {
    $('displayName').value = saved.name || '';
    $('displayEmail').value = saved.email || '';
  }
  dialog.showModal();
});
$('closeDialog').addEventListener('click', () => dialog.close());

function getProfile() {
  try { return JSON.parse(localStorage.getItem('ticknedo-profile') || 'null'); }
  catch (_) { return null; }
}
function refreshAccountButton() {
  const profile = getProfile();
  $('accountBtn').textContent = profile?.name ? `Hi, ${profile.name.slice(0, 12)}` : 'Sign in';
}
$('saveProfile').addEventListener('click', () => {
  const name = $('displayName').value.trim();
  const email = $('displayEmail').value.trim();
  if (!name) {
    $('profileMessage').textContent = 'Please enter a display name.';
    return;
  }
  try {
    localStorage.setItem('ticknedo-profile', JSON.stringify({name, email}));
    $('profileMessage').textContent = 'Local profile saved on this device. This is not a real account.';
    refreshAccountButton();
  } catch (_) {
    $('profileMessage').textContent = 'Could not save profile in this browser.';
  }
});
$('clearProfile').addEventListener('click', () => {
  try { localStorage.removeItem('ticknedo-profile'); } catch (_) {}
  $('displayName').value = '';
  $('displayEmail').value = '';
  $('profileMessage').textContent = 'Local profile cleared.';
  refreshAccountButton();
});
refreshAccountButton();
