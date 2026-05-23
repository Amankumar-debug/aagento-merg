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
  const submitBtn = document.getElementById('eq-submit');
  const successEl = document.getElementById('eq-success');

  if (!form) return;

  /* ── Validate a single field ── */
  function validateField(field) {
    const val = field.value.trim();
    if (field.required && !val) {
      field.classList.add('error');
      return false;
    }
    if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      field.classList.add('error');
      return false;
    }
    field.classList.remove('error');
    return true;
  }

  /* Remove error styling on user input */
  form.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => el.classList.remove('error'));
    el.addEventListener('change', () => el.classList.remove('error'));
  });

  async function sendEmail(formData) {
    if (typeof emailjs === 'undefined') {
      throw new Error('EmailJS is not loaded. Please add the EmailJS script to the page.');
    }

    const templateParams = {
      first_name: formData.firstName,
      last_name: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      message: formData.query,
      submitted_at: formData.submittedAt,
    };

    return emailjs.send('service_4cprtc5', 'template_0mv6s4d', templateParams);
  }

  /* ── Submit handler ── */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    /* Validate all required fields */
    const fields = form.querySelectorAll('input[required], textarea[required]');
    let valid = true;
    fields.forEach(f => { if (!validateField(f)) valid = false; });
    if (!valid) return;

    /* Show spinner */
    submitBtn.disabled = true;
    submitBtn.querySelector('.btn-text').style.display = 'none';
    submitBtn.querySelector('.btn-spinner').style.display = 'inline';

    /* Collect data */
    const data = {
      firstName:   form.firstName.value.trim(),
      lastName:    form.lastName.value.trim(),
      email:       form.email.value.trim(),
      phone:       form.phone.value.trim(),
      // company:     form.company.value.trim(),
      // industry:    form.industry.value,
      // package:     form.package.value,
      query:       form.query.value.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      await sendEmail(data);
    } catch (error) {
      console.error('Email send failed', error);
      alert('Unable to send your enquiry right now. Please try again later.');
      submitBtn.disabled = false;
      submitBtn.querySelector('.btn-text').style.display = 'inline';
      submitBtn.querySelector('.btn-spinner').style.display = 'none';
      return;
    }

    /* Show success state */
    let overlay = document.getElementById('eq-success-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'eq-success-overlay';
      overlay.className = 'eq-success-overlay';
      document.body.appendChild(overlay);
      
      // Close popup if clicking on overlay
      overlay.addEventListener('click', () => {
        overlay.style.display = 'none';
        successEl.style.display = 'none';
      });
    }
    overlay.style.display = 'block';
    successEl.style.display = 'block';

    // Reset form fields
    form.reset();

    // Reset submit button state
    submitBtn.disabled = false;
    submitBtn.querySelector('.btn-text').style.display = 'inline';
    submitBtn.querySelector('.btn-spinner').style.display = 'none';

    console.log("thank you")

    console.log('Form submitted:', data);
    /* TODO: Replace the simulate above with a real fetch/POST:
       await fetch('/api/enquiry', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify(data)
       });
    */
  });
});
