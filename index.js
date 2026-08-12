// ===== Hamburger menu toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
    navToggle.innerHTML = navLinks.classList.contains('show') ? '&#10005;' : '&#9776;';
  });

  // Close menu after clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      navToggle.innerHTML = '&#9776;';
    });
  });
}


// ===== Contact form validation =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const nameInput = document.getElementById('cname');
  const emailInput = document.getElementById('cemail');
  const messageInput = document.getElementById('cmessage');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  let isValid = true;

  [nameInput, emailInput, messageInput].forEach(input => {
    input.classList.remove('invalid');
  });
  document.querySelectorAll('.error-msg').forEach(msg => msg.textContent = '');

  if (nameInput.value.trim() === '') {
    showError(nameInput, 'cnameError', 'Please enter your name');
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    showError(emailInput, 'cemailError', 'Please enter a valid email');
    isValid = false;
  }

  if (messageInput.value.trim() === '') {
    showError(messageInput, 'cmessageError', 'Please write a message');
    isValid = false;
  }

  if (isValid) {
    contactForm.submit();
  }
});


  function showError(input, errorId, message) {
    input.classList.add('invalid');
    document.getElementById(errorId).textContent = message;
  }
}


// ===== Back to top button =====
const backToTop = document.getElementById('backToTop');

if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// ===== Smooth scroll for nav links (since this is a single-page site) =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
