// Custom Cursor Glow
const cursorGlow = document.querySelector('.cursor-glow');
document.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});

// Reveal Animations on Scroll
const reveals = document.querySelectorAll('.reveal, .glass-card, .timeline-item');

const revealOnScroll = () => {
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const revealTop = el.getBoundingClientRect().top;
        const revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Contact Form Submission (Mock)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;
        
        btn.textContent = 'Sending...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = 'Message Sent!';
            btn.style.backgroundColor = '#10b981';
            contactForm.reset();
            
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// Certificate Modal Logic
const certModal = document.getElementById('certModal');
const modalTitle = document.getElementById('modalTitle');
const certDoc = document.getElementById('certDoc');
const closeModal = document.querySelector('.close-modal');
const certBtns = document.querySelectorAll('.cert-btn');

if (certBtns.length > 0 && certModal) {
    certBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const certName = btn.getAttribute('data-cert');
            const certDocSrc = btn.getAttribute('data-doc');
            
            modalTitle.textContent = certName;
            certDoc.src = certDocSrc;
            
            certModal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    closeModal.addEventListener('click', () => {
        certModal.classList.remove('show');
        document.body.style.overflow = '';
        setTimeout(() => certDoc.src = "", 300); // Clear iframe memory on close
    });

    window.addEventListener('click', (e) => {
        if (e.target === certModal) {
            certModal.classList.remove('show');
            document.body.style.overflow = '';
            setTimeout(() => certDoc.src = "", 300); // Clear iframe memory on close
        }
    });
}
