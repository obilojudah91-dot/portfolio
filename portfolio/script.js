// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});

// Dark mode toggle
const toggle = document.getElementById('theme-toggle');
const body = document.body;
if (toggle) {
    toggle.addEventListener('click', () => {
        body.classList.toggle('dark');
        toggle.textContent = body.classList.contains('dark') ? 'light mode' : 'dark mode';
    });
} else {
    console.error('Theme toggle button not found!');
}

// Run on Live Server: Show an alert if not on Live Server (i.e., running as file://)
if (location.protocol === 'file:') {
    alert('Please run this site using a Live Server for full functionality.');
}