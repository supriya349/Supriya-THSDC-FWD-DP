// Smooth Scroll for Navigation

document.querySelectorAll('nav a').forEach(anchor => {

  anchor.addEventListener('click', function(e) {

    e.preventDefault();

    document.querySelector(this.getAttribute('href'))

      .scrollIntoView({ behavior: 'smooth' });

  });

});

// Simple form alert

document.getElementById("contactForm").addEventListener("submit", function(e) {

  e.preventDefault();

  alert("Thank you! Your message has been sent.");

});