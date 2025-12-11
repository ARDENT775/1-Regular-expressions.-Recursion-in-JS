const emailInput = document.getElementById('email');
const messageEl = document.getElementById('email-message');
const sendBtn = document.getElementById('send-btn');

function isValidEmail(value) {
  const trimmed = value.trim();
  if (trimmed !== value) return false;
  if (/\s/.test(value)) return false;

  const parts = value.split('@');
  if (parts.length !== 2) return false;

  const local = parts[0];
  const domain = parts[1];

  if (!local) return false;
  if (local.startsWith('.') || local.endsWith('.')) return false;

  if (!/^[A-Za-z0-9._%+-]+$/.test(local)) return false;
  if (!/^[A-Za-z0-9.-]+$/.test(domain)) return false;

      if (!domain.includes('.')) return false;

      const labels = domain.split('.');

      if (labels.some(label => label.length === 0)) return false;

      const zone = labels[labels.length - 1];
      if (zone.length < 2) return false;
      if (!/^[A-Za-z]+$/.test(zone)) return false;

      return true;
    }

    function updateState() {
      const value = emailInput.value;

      if (isValidEmail(value)) {
        emailInput.classList.remove('invalid');
        emailInput.classList.add('valid');

        messageEl.textContent = 'Ок';
        messageEl.classList.remove('error');
        messageEl.classList.add('ok');

        sendBtn.disabled = false;
      } else {
        emailInput.classList.remove('valid');
        emailInput.classList.add('invalid');

        messageEl.textContent = 'Введите корректный e-mail';
        messageEl.classList.remove('ok');
        messageEl.classList.add('error');

        sendBtn.disabled = true;
      }
    }

    emailInput.addEventListener('input', updateState);

    sendBtn.addEventListener('click', function () {
      alert('Введённая почта: ' + emailInput.value);
    });

    updateState();