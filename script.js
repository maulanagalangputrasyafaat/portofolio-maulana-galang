/* ============================================
   PORTFOLIO SCRIPT
   Maulana Galang Putra Syafaat
   ============================================ */

// === NAVBAR SCROLL EFFECT ===
// Show a local placeholder instead of broken-image icons when portfolio assets are not added yet.
document.querySelectorAll('img').forEach((img) => {
    img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = 'true';
        const label = img.alt || 'Image';
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
                <rect width="800" height="600" fill="#171722"/>
                <rect x="40" y="40" width="720" height="520" rx="24" fill="#222232" stroke="#6c63ff" stroke-width="8"/>
                <text x="400" y="290" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="36">${label}</text>
                <text x="400" y="350" text-anchor="middle" fill="#00d4aa" font-family="Arial, sans-serif" font-size="24">Tambahkan gambar ke folder proyek</text>
            </svg>`;
        img.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
    });
});

const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// === MOBILE NAV TOGGLE ===
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// === ACTIVE NAV LINK ON SCROLL ===
const sections = document.querySelectorAll('section');
const navLinkItems = document.querySelectorAll('.nav-link:not(.btn-download-cv)');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// === TYPING EFFECT ===
const typingTexts = [
    'Software Developer',
    'Web Developer',
    'UI/UX Enthusiast',
    'RPL Student',
    'Problem Solver'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeEffect() {
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

typeEffect();

// === COUNTER ANIMATION ===
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// === SCROLL ANIMATIONS (Intersection Observer) ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counter animation when about section is visible
            if (entry.target.classList.contains('about')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.project-card, .cert-card, .contact-card, .about, .skills-grid').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// === PROJECT FILTER ===
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.6s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// === CERTIFICATE MODAL ===
function viewCertificate(imgSrc) {
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('modalImg');
    modalImg.src = imgSrc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('certModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
document.getElementById('certModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// === SCROLL TO TOP ===
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// === DOWNLOAD CV ===
document.getElementById('downloadCV').addEventListener('click', (e) => {
    e.preventDefault();
    downloadCV();
});

function downloadCV() {
    // === GENERATE CV PDF ===
    // Membuat CV dalam format HTML yang bisa didownload
    const cvContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>CV - Maulana Galang Putra Syafaat</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', Arial, sans-serif; color: #333; line-height: 1.6; padding: 40px; max-width: 800px; margin: 0 auto; }
            .header { text-align: center; border-bottom: 3px solid #6c63ff; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { font-size: 28px; color: #1a1a2e; margin-bottom: 5px; }
            .header h2 { font-size: 16px; color: #6c63ff; font-weight: 500; margin-bottom: 10px; }
            .header p { font-size: 13px; color: #666; }
            .section { margin-bottom: 25px; }
            .section h3 { font-size: 18px; color: #1a1a2e; border-left: 4px solid #6c63ff; padding-left: 12px; margin-bottom: 12px; }
            .section p, .section li { font-size: 14px; color: #555; }
            .section ul { padding-left: 20px; }
            .section li { margin-bottom: 6px; }
            .skills-list { display: flex; flex-wrap: wrap; gap: 8px; }
            .skill-tag { background: #f0eeff; color: #6c63ff; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
            .project-item { background: #f9f9f9; padding: 12px 16px; border-radius: 8px; margin-bottom: 10px; border-left: 3px solid #00d4aa; }
            .project-item h4 { font-size: 14px; color: #1a1a2e; }
            .project-item p { font-size: 13px; color: #666; }
            .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
            @media print { body { padding: 20px; } }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>MAULANA GALANG PUTRA SYAFAAT</h1>
            <h2>Software Developer | Rekayasa Perangkat Lunak</h2>
            <p>📍 Krian, Sidoarjo, Jawa Timur | ✉️ galangmaulana0401@gmail.com | 📱 +62 889-9187-0659</p>
        </div>

        <div class="section">
            <h3>Tentang Saya</h3>
            <p>Siswa jurusan Rekayasa Perangkat Lunak di SMK Krian 1 Sidoarjo yang memiliki passion dalam pengembangan software dan teknologi. Berpengalaman dalam pengembangan web, mobile, dan desktop application. Selalu bersemangat untuk belajar teknologi baru dan menciptakan solusi digital yang inovatif.</p>
        </div>

        <div class="section">
            <h3>Pendidikan</h3>
            <div class="grid-2">
                <div>
                    <p><strong>SMK Krian 1 Sidoarjo</strong></p>
                    <p>Rekayasa Perangkat Lunak (RPL)</p>
                </div>
                <div style="text-align: right;">
                    <p>2026 - Sekarang</p>
                    <p>Sidoarjo, Jawa Timur</p>
                </div>
            </div>
        </div>

        <div class="section">
            <h3>Keahlian</h3>
            <div class="skills-list">
                <span class="skill-tag">HTML/CSS</span>
                <span class="skill-tag">JavaScript</span>
                <span class="skill-tag">Python</span>
                <span class="skill-tag">Java</span>
                <span class="skill-tag">Android Studio</span>
            </div>
        </div>

        <div class="section">
            <h3>Proyek</h3>
            <div class="project-item">
                <h4>Sistem sandang pangan</h4>
                <p>mengelola tanaman untuk kebutuhan pangan masyarakat maupun untuk diri sendiri.</p>
            </div>
            <div class="project-item">
                <h4>Coming Soon</h4>
                <p>Projek menyusull</p>
            </div>
            <div class="project-item">
                <h4>Coming Soon</h4>
                <p>Projek menyusull</p>
            </div>
            <div class="project-item">
                <h4>Coming Soon</h4>
                <p>Projek menyusull</p>
            </div>
        </div>

        <div class="section">
            <h3>Certificates</h3>
            <ul>
                <li>Certificate in HTML - coding Indonesia (2026)</li>
                <li>Certificate in CSS - coding Indonesia (2026)</li>
                <li>Certificate in JavaScript - coding Indonesia (2026)</li>
                <li>Certificate in Python - coding Indonesia (2026)</li>
            </ul>
        </div>

        <div class="section">
            <h3>Reason for Choosing RPL Major</h3>
            <p>I choose the RPL major because I have a great interest in the world of technology and programming. I believe that software has the power to change the world — from simple applications to complex systems that help many people. In this major, I can develop my technical skills and creativity to create impactful digital solutions.</p>
        </div>

        <div class="section">
            <h3>Contact</h3>
            <ul>
                <li>📧 Email: galangmaulana0401@gmail.com</li>
                <li>📱 Telepon: +62 889-9187-0659</li>
                <li>💼 LinkedIn: https://www.linkedin.com/in/maulana-galang-0a8b7044a</li>
                <li>💻 GitHub: https://github.com/maulanagalangputrasyafaat</li>
                <li>📷 Instagram: https://www.instagram.com/renr.en649</li>
            </ul>
        </div>
    </body>
    </html>
    `;

    // Buat blob dan download
    const blob = new Blob([cvContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_Maulana_Galang_Putra_Syafaat.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Notifikasi
    showNotification('CV berhasil didownload! 📄');
}

// === NOTIFICATION ===
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #6c63ff, #00d4aa);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-size: 0.9rem;
        font-weight: 600;
        z-index: 3000;
        box-shadow: 0 8px 30px rgba(108, 99, 255, 0.4);
        animation: slideIn 0.3s ease;
        font-family: 'Inter', sans-serif;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
`;
document.head.appendChild(style);

// === CONTACT FORM ===
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Pesan berhasil dikirim! Terima kasih 🎉');
    e.target.reset();
});

// === SMOOTH REVEAL ON LOAD ===
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// === PARALLAX EFFECT ON HERO SHAPES ===
window.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

console.log('%c🚀 Portfolio Maulana Galang Putra Syafaat', 'color: #6c63ff; font-size: 20px; font-weight: bold;');
console.log('%cSMK Krian 1 Sidoarjo - Rekayasa Perangkat Lunak', 'color: #00d4aa; font-size: 14px;');
