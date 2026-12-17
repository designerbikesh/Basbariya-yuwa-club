// Members page navigation and footer utilities.
document.addEventListener("DOMContentLoaded", () => {
 const toggle=document.getElementById("menuToggle"), nav=document.getElementById("nav");
 if(toggle&&nav){toggle.addEventListener("click",()=>{nav.classList.toggle("open");toggle.setAttribute("aria-expanded",nav.classList.contains("open")?"true":"false");});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));}
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 const clock=document.querySelector("[data-nepali-clock]");const tick=()=>{if(clock)clock.textContent=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kathmandu",hour:"2-digit",minute:"2-digit",second:"2-digit"}).format(new Date())+" NPT";};tick();if(clock)setInterval(tick,1000);
});
