// Homepage interactions: event countdown, photo carousel and pass verification.
// Update EVENT_DATE when the club announces its next event.
const EVENT_DATE = new Date('2027-01-01T09:00:00+05:45');
const eventLabel = document.getElementById('eventDateLabel');
if (eventLabel) eventLabel.textContent = '01 January 2027 · 9:00 AM (Nepal Time) · Update this date when your event is confirmed';
function updateCountdown(){
  const diff = Math.max(0, EVENT_DATE.getTime() - Date.now());
  const vals = {days:Math.floor(diff/86400000),hours:Math.floor(diff%86400000/3600000),minutes:Math.floor(diff%3600000/60000),seconds:Math.floor(diff%60000/1000)};
  Object.entries(vals).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.textContent=String(value).padStart(2,'0');});
}
updateCountdown();setInterval(updateCountdown,1000);
const slider=document.getElementById('photoSlider');
if(slider){const slides=[...slider.querySelectorAll('.slide')],dots=slider.querySelector('.slide-dots');let current=0;slides.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',`Show photo ${i+1}`);b.addEventListener('click',()=>show(i));dots.appendChild(b)});const dotButtons=[...dots.children];function show(i){current=(i+slides.length)%slides.length;slides.forEach((s,n)=>s.classList.toggle('active',n===current));dotButtons.forEach((b,n)=>b.classList.toggle('active',n===current));}slider.querySelector('.slide-prev').addEventListener('click',()=>show(current-1));slider.querySelector('.slide-next').addEventListener('click',()=>show(current+1));show(0);setInterval(()=>show(current+1),5000);}
const verifyForm=document.getElementById('verifyForm');
verifyForm?.addEventListener('submit',e=>{e.preventDefault();const code=document.getElementById('passCode').value.trim();const out=document.getElementById('verifyStatus');out.textContent='Pass verification will be available after the club connects its registration and pass database. Please contact the club to confirm this pass.';out.style.color='#9a5b00';});


// Homepage-only navigation, clock and footer year.
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', nav.classList.contains('open') ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => nav.classList.remove('open')));
}
function updateClubClock() {
  const clock = document.querySelector('[data-nepali-clock]');
  if (clock) {
    const output = clock.querySelector('[data-nepali-clock]') || clock;
    output.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', second: '2-digit'
    }).format(new Date()) + ' NPT';
  }
}
updateClubClock();
setInterval(updateClubClock, 1000);
const homeYear = document.getElementById('year');
if (homeYear) homeYear.textContent = new Date().getFullYear();

// Membership form: front-end acknowledgement only; connect a database/email service to receive submissions.
const memberForm = document.getElementById('memberForm');
memberForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = document.getElementById('memberStatus');
  if (status) {
    status.textContent = 'Thank you for your interest. This form is not connected to a submission database yet. Please contact the club to complete your registration.';
    status.style.color = '#9a5b00';
  }
});


/* Reveal the president message card when it enters the viewport. */
const presidentCard = document.querySelector('.president-card.reveal-card');
if (presidentCard) {
  if ('IntersectionObserver' in window) {
    const presidentObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    presidentObserver.observe(presidentCard);
  } else {
    presidentCard.classList.add('is-visible');
  }
}
