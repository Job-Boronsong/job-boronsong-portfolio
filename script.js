const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

toggle?.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
});

const closeNavigation = () => {
  navigation?.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
  if (toggle) toggle.textContent = 'Menu';
};

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation?.classList.contains('open')) {
    closeNavigation();
    toggle?.focus();
  }
});

window.matchMedia('(min-width: 761px)').addEventListener('change', (event) => {
  if (event.matches) closeNavigation();
});

document.querySelector('#year').textContent = String(new Date().getFullYear());

const copyEmailButton = document.querySelector('#copy-email');
const copyFeedback = document.querySelector('#copy-feedback');

copyEmailButton?.addEventListener('click', async () => {
  const email = copyEmailButton.dataset.email;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(email);
    } else {
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.position = 'absolute';
      field.style.left = '-9999px';
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand('copy');
      field.remove();
      if (!copied) throw new Error('Copy command unavailable');
    }
    copyFeedback.textContent = 'Email address copied.';
  } catch {
    copyFeedback.textContent = 'Please copy this address: ' + email;
  }
});
