// Contact form alert
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  alert('Thank you! Your message has been received.');
});

// Theme toggle
document.getElementById('theme-toggle').addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');
  const current = document.body.classList.contains('dark-mode') ? 'Dark' : 'Light';
  this.textContent = `Switch Theme`;
});
