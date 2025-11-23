document.addEventListener("DOMContentLoaded", () => {
const wrapper = document.getElementById("page-wrapper");

// Ensure page starts at top immediately
window.scrollTo(0,0);

// Small delay to allow scroll reset, then fade in
setTimeout(() => {
wrapper.classList.remove("fade-out");
triggerFadeIn(); // Trigger fade-in for all visible elements on load
}, 50);

// Fade out on navigation
document.querySelectorAll("nav a").forEach(link => {
const href = link.getAttribute("href");
if(!href || href.startsWith("#")) return;

link.addEventListener("click", e => {
e.preventDefault();
wrapper.classList.add("fade-out");
setTimeout(() => {
window.scrollTo(0,0);
window.location.href = href;
}, 600);
});
});

// Function to check and add 'appear' class
function triggerFadeIn() {
document.querySelectorAll('.fade-in').forEach(el => {
const rect = el.getBoundingClientRect();
if(rect.top < window.innerHeight - 60){
el.classList.add('appear');
}
});
}

// Trigger fade-in on scroll
window.addEventListener('scroll', triggerFadeIn);
});
