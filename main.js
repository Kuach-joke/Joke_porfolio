// Lightbox for project gallery images
document.addEventListener("DOMContentLoaded", function () {
  // Lightbox logic
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.lightbox .close');
  if (document.querySelectorAll('.gallery-img')) {
    document.querySelectorAll('.gallery-img').forEach(img => {
      img.addEventListener('click', function () {
        lightbox.style.display = 'flex';
        lightboxImg.src = this.dataset.img;
        lightboxImg.alt = this.alt;
      });
    });
    if (closeBtn) {
      closeBtn.onclick = function () {
        lightbox.style.display = 'none';
      }
    }
    if (lightbox) {
      lightbox.onclick = function (e) {
        if (e.target == lightbox) lightbox.style.display = 'none';
      }
    }
  }

  // Contact form validation and confirmation
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      let valid = true;

      // Name validation
      const name = document.getElementById('name');
      const nameError = document.getElementById('name-error');
      if (!name.value.trim()) {
        nameError.textContent = "Please enter your full name.";
        valid = false;
      } else {
        nameError.textContent = "";
      }

      // Email validation
      const email = document.getElementById('email');
      const emailError = document.getElementById('email-error');
      const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if (!email.value.trim()) {
        emailError.textContent = "Please enter your email address.";
        valid = false;
      } else if (!emailPattern.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        valid = false;
      } else {
        emailError.textContent = "";
      }

      // Message validation
      const message = document.getElementById('message');
      const messageError = document.getElementById('message-error');
      if (!message.value.trim()) {
        messageError.textContent = "Please enter your message.";
        valid = false;
      } else if (message.value.trim().length < 5) {
        messageError.textContent = "Message should be at least 5 characters.";
        valid = false;
      } else {
        messageError.textContent = "";
      }

      // Prevent form submission if any field is empty
      if (!valid) {
        e.preventDefault();
        return false;
      }

      // Confirmation message (for AJAX forms, otherwise Formspree redirects)
      e.preventDefault();
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then(response => {
          if (response.ok) {
            form.reset();
            document.getElementById('form-confirmation').style.display = "block";
          } else {
            alert('There was a problem sending your message.');
          }
        })
        .catch(() => {
          alert('There was a problem sending your message.');
        });
    });
  }
});