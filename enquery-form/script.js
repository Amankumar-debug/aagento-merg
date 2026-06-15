/* ── Mobile nav toggle ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('eq-form');
  const waitlistForm = document.getElementById('waitlistForm');
  const submitBtn = document.getElementById('eq-submit');
  const successEl = document.getElementById('eq-success');

  if (!form) return;

  let currentCaptchaText = "";

  /* ── Generate Captcha ── */
  function generateCaptcha() {
    const canvas = document.getElementById('captchaCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Generate alphanumeric text (omitting confusing characters like O, 0, I, 1)
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let captchaText = "";
    for (let i = 0; i < 5; i++) {
      captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    currentCaptchaText = captchaText;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#f0f3ff');
    gradient.addColorStop(1, '#e2e8f0');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add noise lines
    ctx.strokeStyle = "rgba(50, 95, 244, 0.15)";
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.lineWidth = Math.random() * 2 + 1;
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Add noise dots
    for (let i = 0; i < 35; i++) {
      ctx.fillStyle = "rgba(50, 95, 244, 0.2)";
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw text with distortions
    ctx.textBaseline = 'middle';
    const charWidth = (canvas.width - 40) / captchaText.length;

    for (let i = 0; i < captchaText.length; i++) {
      const char = captchaText[i];
      const fontSize = Math.floor(Math.random() * 8) + 22; // 22px to 30px
      ctx.font = `bold ${fontSize}px "Montserrat", sans-serif`;

      // Harmonious dark brand colors for text
      const colors = ['#2f55d4', '#4282b0', '#1a1a2e', '#28a84a', '#1e4be0'];
      ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

      // Character rotation and positioning
      const x = 20 + i * charWidth + Math.random() * 6 - 3;
      const y = canvas.height / 2 + Math.random() * 8 - 4;
      const angle = (Math.random() * 30 - 15) * Math.PI / 180; // -15 to 15 degrees

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillText(char, 0, 0);
      ctx.restore();
    }
  }

  /* ── Validate a single field ── */
  function validateField(field, isSubmit = false) {
    const val = field.value.trim();
    const errorEl = document.getElementById(`${field.id}-error`);
    let errorMessage = "";

    // Required validation
    if (field.required && !val) {
      errorMessage = "This field is required.";
    }
    // Email pattern validation
    else if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      errorMessage = "Please enter a valid email address.";
    }
    // Captcha validation
    else if (field.id === 'captchaInput') {
      if (!val) {
        errorMessage = "Verification code is required.";
      } else if (isSubmit || field.dataset.touched === "true") {
        if (val.toUpperCase() !== currentCaptchaText) {
          errorMessage = "Incorrect verification code. Please try again.";
        }
      }
    }

    if (errorMessage) {
      field.classList.add('error');
      if (errorEl) {
        errorEl.textContent = errorMessage;
        errorEl.style.display = 'block';
      }
      return false;
    } else {
      field.classList.remove('error');
      if (errorEl) {
        errorEl.textContent = "";
        errorEl.style.display = 'none';
      }
      return true;
    }
  }

  /* Remove error styling on user input and validate active fields */
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => {
      if (el.id === 'captchaInput') {
        el.classList.remove('error');
        const errorEl = document.getElementById('captchaInput-error');
        if (errorEl) {
          errorEl.textContent = "";
          errorEl.style.display = 'none';
        }
      } else {
        validateField(el);
      }
    });

    el.addEventListener('blur', () => {
      if (el.id === 'captchaInput') {
        el.dataset.touched = "true";
      }
      validateField(el);
    });

    el.addEventListener('change', () => {
      validateField(el);
    });
  });

  // Captcha refresh logic
  const refreshBtn = document.getElementById('refreshCaptcha');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      generateCaptcha();
      const captchaInput = document.getElementById('captchaInput');
      if (captchaInput) {
        captchaInput.value = "";
        captchaInput.dataset.touched = "false";
        captchaInput.classList.remove('error');
        const errorEl = document.getElementById('captchaInput-error');
        if (errorEl) {
          errorEl.textContent = "";
          errorEl.style.display = 'none';
        }
      }
    });
  }

  // Initial captcha generation
  generateCaptcha();

// Function to POST waitlist data
async function postData(data) {
  const url = 'https://bridge-gad-dev.aagento.ai/api/v1/waitlist?type=WAITLIST';
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const err = await response.text();
    throw new Error('Network response was not ok: ' + err);
  }
  return response.json();
}

// Function to POST sales data
async function postSalesData(data) {
  const url = 'https://bridge-gad-dev.aagento.ai/api/v1/waitlist?type=SALES';
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    const err = await response.text();
    throw new Error('Network response was not ok: ' + err);
  }
  return response.json();
}

// Waitlist form submission
if (waitlistForm) {
  const wlSubmitBtn = waitlistForm.querySelector('.submit-btn');
  waitlistForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const wlFields = waitlistForm.querySelectorAll('input[required], textarea[required]');
    let wlValid = true;
    wlFields.forEach(f => { if (!validateField(f, true)) wlValid = false; });
    if (!wlValid) return;
    const data = {
      name: document.getElementById('wl-name')?.value.trim() || '',
      email: document.getElementById('wl-email')?.value.trim() || '',
      phone: document.getElementById('wl-phone')?.value.trim() || '',
      organisation: document.getElementById('wl-organisation')?.value.trim() || '',
      description: document.getElementById('wl-description')?.value.trim() || '',
      type: 'WAITLIST',
      heardFrom: document.getElementById('wl-heardFrom')?.value.trim() || ''
    };
    try {
      await postData(data);
      // Show success overlay
      let overlay = document.getElementById('eq-success-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'eq-success-overlay';
        overlay.className = 'eq-success-overlay';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', () => {
          overlay.style.display = 'none';
          successEl.style.display = 'none';
        });
      }
      overlay.style.display = 'block';
      successEl.style.display = 'block';
      // Close the waitlist modal
      const modal = document.getElementById('waitlistModal');
      if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
      waitlistForm.reset();
    } catch (err) {
      console.error(err);
      alert('Failed to join waitlist. Please try again later.');
    }
  });
}

// Main contact form submission
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const fields = form.querySelectorAll('input[required], textarea[required]');
  let valid = true;
  fields.forEach(f => { if (!validateField(f, true)) valid = false; });
  if (!valid) {
    const captchaInput = document.getElementById('captchaInput');
    if (captchaInput && captchaInput.classList.contains('error') && captchaInput.value.trim()) {
      generateCaptcha();
      captchaInput.value = '';
      captchaInput.dataset.touched = 'false';
    }
    return;
  }
  // Show spinner
  submitBtn.disabled = true;
  submitBtn.querySelector('.btn-text').style.display = 'none';
  submitBtn.querySelector('.btn-spinner').style.display = 'inline';
  const data = {
    name: document.getElementById('firstName')?.value.trim() || '',
    email: document.getElementById('email')?.value.trim() || '',
    phone: document.getElementById('phone')?.value.trim() || '',
    organisation: document.getElementById('company')?.value.trim() || '',
    description: document.getElementById('query')?.value.trim() || '',
    type: 'SALES',
    heardFrom: ''
  };
  try {
    await postData(data);
    let storedEnquiries = [];
    try {
      storedEnquiries = JSON.parse(localStorage.getItem('aagentoEnquiries') || '[]');
    } catch (storageError) {
      storedEnquiries = [];
    }
    storedEnquiries.unshift({
      ...data,
      status: 'New',
      submittedAt: new Date().toISOString()
    });
    localStorage.setItem('aagentoEnquiries', JSON.stringify(storedEnquiries));
    // Show success overlay
    let overlay = document.getElementById('eq-success-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'eq-success-overlay';
      overlay.className = 'eq-success-overlay';
      document.body.appendChild(overlay);
      overlay.addEventListener('click', () => {
        overlay.style.display = 'none';
        successEl.style.display = 'none';
      });
    }
    overlay.style.display = 'block';
    successEl.style.display = 'block';
    form.reset();
  } catch (err) {
    console.error(err);
    alert('Unable to send your enquiry right now. Please try again later.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.querySelector('.btn-text').style.display = 'inline';
    submitBtn.querySelector('.btn-spinner').style.display = 'none';
    generateCaptcha();
  }
});


});
