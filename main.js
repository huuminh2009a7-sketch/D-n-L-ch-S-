// Navigation highlight active page
document.addEventListener('DOMContentLoaded', function() {
  const currentPage = window.location.pathname;
  const navLinks = document.querySelectorAll('.navbar-links a');
  
  navLinks.forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.style.color = '#c9a961';
    }
  });
});

// Smooth scroll untuk internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Mobile menu toggle (optional, khi cần)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navbarLinks = document.querySelector('.navbar-links');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', function() {
    navbarLinks.classList.toggle('active');
  });
}
