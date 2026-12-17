/* Reveal cards and sections as they enter the viewport */
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll(
    ".reveal, .about-card, .objective-card, .value-card, .focus-item, .president-panel"
  );

  if (!("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  items.forEach(item => {
    if (!item.classList.contains("reveal")) item.classList.add("reveal");
    observer.observe(item);
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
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
