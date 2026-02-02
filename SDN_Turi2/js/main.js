// ========================================
// SMOOTH SCROLL NAVIGATION
// ========================================
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// INTERSECTION OBSERVER - ANIMASI SCROLL
// ========================================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.feature-card, .activity-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// ========================================
// NAVBAR STICKY & BACKGROUND ON SCROLL
// ========================================
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// ========================================
// ACTIVE NAVIGATION HIGHLIGHT
// ========================================
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
        link.classList.add('active');
    }
});

// ========================================
// MOBILE MENU TOGGLE
// ========================================
function createMobileMenuToggle() {
    const nav = document.querySelector('nav');
    const navUl = nav.querySelector('ul');
    
    // Buat tombol hamburger
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '☰';
    hamburger.setAttribute('aria-label', 'Toggle menu');
    
    // Sisipkan sebelum nav
    nav.parentNode.insertBefore(hamburger, nav);
    
    // Toggle menu
    hamburger.addEventListener('click', function() {
        navUl.classList.toggle('show');
        this.classList.toggle('active');
        this.innerHTML = this.classList.contains('active') ? '✕' : '☰';
    });
    
    // Tutup menu saat link diklik
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function() {
            navUl.classList.remove('show');
            hamburger.classList.remove('active');
            hamburger.innerHTML = '☰';
        });
    });
}

// Jalankan jika lebar layar <= 768px
if (window.innerWidth <= 768) {
    createMobileMenuToggle();
}

// ========================================
// COUNTER ANIMATION (untuk statistik)
// ========================================
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Observasi elemen counter jika ada
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            const target = parseInt(entry.target.getAttribute('data-target'));
            animateCounter(entry.target, target);
            entry.target.classList.add('counted');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(counter => {
    counterObserver.observe(counter);
});

// ========================================
// BACK TO TOP BUTTON
// ========================================
function createBackToTop() {
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '↑';
    backToTop.setAttribute('aria-label', 'Kembali ke atas');
    document.body.appendChild(backToTop);
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

createBackToTop();

// ========================================
// FORM VALIDATION (jika ada form)
// ========================================
const forms = document.querySelectorAll('form');
forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const inputs = form.querySelectorAll('input, textarea');
        
        inputs.forEach(input => {
            if (input.hasAttribute('required') && !input.value.trim()) {
                isValid = false;
                input.classList.add('error');
                
                // Hapus error saat user mulai mengetik
                input.addEventListener('input', function() {
                    this.classList.remove('error');
                });
            }
        });
        
        if (isValid) {
            alert('Formulir berhasil dikirim!');
            form.reset();
        } else {
            alert('Mohon lengkapi semua field yang wajib diisi.');
        }
    });
});

// ========================================
// LAZY LOADING IMAGES
// ========================================
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// ========================================
// ACCORDION (jika ada)
// ========================================
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', function() {
        const content = this.nextElementSibling;
        const isOpen = content.style.maxHeight;
        
        // Tutup semua accordion lain
        document.querySelectorAll('.accordion-content').forEach(item => {
            item.style.maxHeight = null;
        });
        
        // Toggle accordion yang diklik
        if (!isOpen) {
            content.style.maxHeight = content.scrollHeight + 'px';
        }
        
        this.classList.toggle('active');
    });
});

// ========================================
// SEARCH FUNCTIONALITY (jika ada search box)
// ========================================
const searchInput = document.querySelector('.search-input');
if (searchInput) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const items = document.querySelectorAll('.searchable-item');
        
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(searchTerm)) {
                item.style.display = '';
            } else {
                item.style.display = 'none';
            }
        });
    });
}

// ========================================
// MODAL POPUP (jika ada)
// ========================================
const modalTriggers = document.querySelectorAll('[data-modal]');
modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function() {
        const modalId = this.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }
    });
});

const closeButtons = document.querySelectorAll('.modal-close');
closeButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const modal = this.closest('.modal');
        modal.classList.remove('show');
        document.body.style.overflow = '';
    });
});

// Tutup modal saat klik di luar
window.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
        document.body.style.overflow = '';
    }
});

// ========================================
// LOADING ANIMATION
// ========================================
window.addEventListener('load', function() {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
});

// ========================================
// CONSOLE WELCOME MESSAGE
// ========================================
console.log('%c SDN Turi 2 Blitar ', 'background: #2563eb; color: white; font-size: 20px; padding: 10px;');
console.log('%c Website sekolah kami dibuat dengan ❤️ ', 'font-size: 12px; color: #666;');