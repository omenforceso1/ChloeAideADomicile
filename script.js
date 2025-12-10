// ===== Mobile Menu Toggle =====
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        mobileMenuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===== Smooth Scrolling =====
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const navbarHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = targetSection.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ===== Navbar Scroll Effect =====
const navbar = document.querySelector('.navbar');

function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections and cards
const elementsToAnimate = document.querySelectorAll('.service-card, .benefit-card, .zone-item, .schedule-item');
elementsToAnimate.forEach(el => observer.observe(el));

// ===== Contact Form Handling =====
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Simple validation
        if (!name || !email || !phone || !message) {
            alert('Veuillez remplir tous les champs du formulaire.');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Veuillez entrer une adresse email valide.');
            return;
        }

        // Phone validation (French format)
        const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
        if (!phoneRegex.test(phone)) {
            alert('Veuillez entrer un numéro de téléphone valide.');
            return;
        }

        // Create mailto link
        const subject = encodeURIComponent(`Demande de contact - ${name}`);
        const body = encodeURIComponent(
            `Nom: ${name}\n` +
            `Email: ${email}\n` +
            `Téléphone: ${phone}\n\n` +
            `Message:\n${message}`
        );

        // For now, show success message
        // In production, this would send to a server
        alert(`Merci ${name} ! Votre message a été reçu. Chloé vous contactera bientôt au ${phone}.`);

        // Reset form
        contactForm.reset();

        // Alternative: Open email client
        // window.location.href = `mailto:chloe@example.com?subject=${subject}&body=${body}`;
    });
}

// ===== Staggered Animation for Grid Items =====
function staggerAnimation(elements, baseDelay = 100) {
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * baseDelay}ms`;
    });
}

// Apply stagger to service cards
const serviceCards = document.querySelectorAll('.service-card');
if (serviceCards.length > 0) {
    staggerAnimation(serviceCards, 80);
}

// Apply stagger to benefit cards
const benefitCards = document.querySelectorAll('.benefit-card');
if (benefitCards.length > 0) {
    staggerAnimation(benefitCards, 100);
}

// ===== CESU Badge Animation on Scroll =====
const cesuBadge = document.querySelector('.cesu-badge');

if (cesuBadge) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const maxScroll = 500; // Maximum scroll distance for effect

        if (scrolled < maxScroll) {
            const scale = 1 + (scrolled / maxScroll) * 0.1;
            cesuBadge.style.transform = `scale(${scale})`;
        }
    });
}

// ===== Initialize on Page Load =====
document.addEventListener('DOMContentLoaded', () => {
    // Initial navbar state
    handleNavbarScroll();

    // Initial nav link highlight
    highlightNavLink();

    // Add entrance animation to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';

        setTimeout(() => {
            heroContent.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }

    console.log('Chloé Sanchez - Aide Ménagère à Domicile - Site chargé avec succès! 🏠✨');
});

// ===== Parallax Effect for Hero Background =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');

    if (heroBackground && scrolled < window.innerHeight) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===== Add hover effect to phone link =====
const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
phoneLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        link.style.transform = 'scale(1.05)';
    });

    link.addEventListener('mouseleave', () => {
        link.style.transform = 'scale(1)';
    });
});
