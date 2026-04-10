// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Set min date for booking to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Booking form submission
document.getElementById('bookingForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  if (!service) { alert('Please select a service.'); return; }
  if (!time) { alert('Please select a time slot.'); return; }

  const confirmation = document.getElementById('confirmation');
  confirmation.classList.remove('hidden');
  confirmation.innerHTML = `
    ✅ Booking Confirmed!<br/><br/>
    <strong>${name}</strong>, your appointment for <strong>${service}</strong><br/>
    is booked on <strong>${date}</strong> at <strong>${time}</strong>.<br/><br/>
    We'll contact you at <strong>${phone}</strong>. See you soon! 💈
  `;

  this.reset();

  // Scroll to confirmation
  confirmation.scrollIntoView({ behavior: 'smooth', block: 'center' });
});

// Smooth active nav highlight on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 80;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.style.color = '#c9a84c';
      } else {
        link.style.color = '';
      }
    }
  });
});
