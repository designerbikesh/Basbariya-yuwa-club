// Contact form email integration

document.getElementById("contactForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();

    const body =
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Phone: " + phone + "\n\n" +
        "Message:\n" + message;

    window.location.href =
        "mailto:basbitraya334@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

});


// Scroll animations

document.addEventListener("DOMContentLoaded", () => {

    const items = document.querySelectorAll(".contact-reveal");

    if (!("IntersectionObserver" in window)) {
        items.forEach(item => item.classList.add("visible"));
    } else {

        const observer = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }

            });

        }, {threshold:0.12});

        items.forEach(item => observer.observe(item));
    }

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});


// This page's responsive navigation, Nepal clock and footer year.
const pageMenuToggle = document.getElementById('menuToggle');
const pageNav = document.getElementById('nav');
if (pageMenuToggle && pageNav) {
  pageMenuToggle.addEventListener('click', () => {
    pageNav.classList.toggle('open');
    pageMenuToggle.setAttribute('aria-expanded', pageNav.classList.contains('open') ? 'true' : 'false');
  });
  pageNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => pageNav.classList.remove('open')));
}
function updatePageClock() {
  const clock = document.querySelector('[data-nepali-clock]');
  if (clock) clock.textContent = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).format(new Date()) + ' NPT';
}
updatePageClock();
setInterval(updatePageClock, 1000);
