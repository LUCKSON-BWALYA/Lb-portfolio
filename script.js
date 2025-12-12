// Configuration - Replace with your backend URL after deployment
const API_URL = 'https://backend-url.onrender.com'; // Update this after deploying backend

// Logo animation on load
window.addEventListener('load', () => {
const logo = document.getElementById('logo');
setTimeout(() => {
logo.classList.add('loaded');
}, 100);


// Track visit
trackVisit();


});

// Function to track visits and send email notification
async function trackVisit() {
try {
const visitData = {
timestamp: new Date().toISOString(),
userAgent: navigator.userAgent,
referrer: document.referrer || 'Direct visit'
};


    await fetch(`${API_URL}/api/track-visit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(visitData)
    });
} catch (error) {
    console.log('Visit tracking unavailable');
}


}

// Navigation functions
function showSection(sectionId) {
// Hide all sections
const sections = document.querySelectorAll('.section');
sections.forEach(section => {
section.classList.remove('active');
});


// Show selected section
const activeSection = document.getElementById(sectionId);
activeSection.classList.add('active');

// Update nav links
const navLinks = document.querySelectorAll('.nav-links li');
const mobileNavLinks = document.querySelectorAll('.mobile-nav li');

navLinks.forEach(link => link.classList.remove('active'));
mobileNavLinks.forEach(link => link.classList.remove('active'));

// Add active class to clicked nav item
navLinks.forEach(link => {
    if (link.textContent.toLowerCase() === sectionId) {
        link.classList.add('active');
    }
});

mobileNavLinks.forEach(link => {
    if (link.textContent.toLowerCase() === sectionId) {
        link.classList.add('active');
    }
});

// Scroll to top
window.scrollTo({ top: 0, behavior: 'smooth' });


}

// Mobile menu toggle
function toggleMenu() {
const mobileNav = document.getElementById('mobileNav');
const menuIcon = document.getElementById('menu-icon');


mobileNav.classList.toggle('open');

if (mobileNav.classList.contains('open')) {
    menuIcon.textContent = '✕';
} else {
    menuIcon.textContent = '☰';
}


}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
const mobileNav = document.getElementById('mobileNav');
const mobileMenu = document.querySelector('.mobile-menu');


if (mobileNav.classList.contains('open') && 
    !mobileNav.contains(e.target) && 
    !mobileMenu.contains(e.target)) {
    toggleMenu();
}


});

// Smooth scroll behavior
document.querySelectorAll('a[href^=”#”]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
const target = document.querySelector(this.getAttribute('href'));
if (target) {
target.scrollIntoView({
behavior: 'smooth',
block: 'start'
});
}
});
});
