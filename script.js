// Navegación móvil
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer click en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer para animaciones de scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observar todos los elementos con clase fade-in-scroll
document.querySelectorAll('.fade-in-scroll').forEach(el => {
    observer.observe(el);
});

// Inicializar las nubes cuando la página se carga
document.addEventListener('DOMContentLoaded', () => {
    const cloudsImages = document.querySelectorAll('.clouds img');
    
    if (cloudsImages.length > 1) {
        // Configurar la segunda capa de nubes con la transformación inicial
        cloudsImages[1].style.transform = 'translateY(-30%) scaleX(-1)';
    }
    
    // Iniciar las nubes en posiciones aleatorias para que no empiecen todas desde el mismo punto
    cloudsImages.forEach((cloud, index) => {
        const randomStart = -Math.random() * 100;
        cloud.style.animationDelay = `${index * -10}s`; // Diferentes retrasos para cada nube
    });
    
    // Inicializar los dropdowns
    document.addEventListener('click', function(event) {
        // Si se hace clic fuera de cualquier dropdown, cerrar todos
        if (!event.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown').forEach(dropdown => {
                dropdown.classList.remove('active');
            });
        }
    });
});

// Función para alternar los dropdowns
function toggleDropdown(element) {
    const dropdown = element.closest('.dropdown');
    
    // Cerrar todos los otros dropdowns
    document.querySelectorAll('.dropdown.active').forEach(activeDropdown => {
        if (activeDropdown !== dropdown) {
            activeDropdown.classList.remove('active');
        }
    });
    
    // Alternar el estado del dropdown actual
    dropdown.classList.toggle('active');
}


// Efecto parallax + oscurecimiento del fondo + textos y botones
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');

    if (hero) {
        // --- Parallax ---
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;

        // --- Oscurecimiento del fondo ---
        let maxScroll = 500; // punto máximo de oscuridad
        let opacityFactor = Math.min(scrolled / maxScroll, 1);

        let startOpacity = 0.4 + (0.3 * opacityFactor);
        let endOpacity   = 0.6 + (0.3 * opacityFactor);

        // Aplicamos el gradiente solo al fondo, no a las nubes
        hero.style.background = `
            linear-gradient(rgba(0, 0, 0, ${startOpacity}),
                            rgba(0, 0, 0, ${endOpacity})),
            url('hero-bg.webp')
        `;
        hero.style.backgroundSize = "cover";
        hero.style.backgroundPosition = "center";
        
        // Ajustamos la opacidad y posición de las nubes según el scroll
        const cloudsImages = document.querySelectorAll('.clouds img');
        if (cloudsImages.length > 0) {
            // Primera capa de nubes
            // Ajuste de opacidad durante el scroll
            cloudsImages[0].style.opacity = Math.max(0.5 - (opacityFactor * 0.15), 0.2);
            // Efecto parallax para la primera capa
            cloudsImages[0].style.transform = `translateX(${-scrolled * 0.03}%) translateY(${scrolled * 0.01}%)`;
            
            // Segunda capa de nubes (si existe)
            if (cloudsImages.length > 1) {
                cloudsImages[1].style.opacity = Math.max(0.2 - (opacityFactor * 0.15), 0.05);
                // Efecto parallax para la segunda capa (diferente velocidad)
                cloudsImages[1].style.transform = `translateX(${-scrolled * 0.02}%) translateY(${scrolled * 0.015}%) translateY(-30%) scaleX(-1)`;
            }
        }

        // --- Fade-out de textos ---
        const title = document.querySelector('.hero-title');
        const description = document.querySelector('.hero-description');
        if (title) title.style.opacity = 1 - opacityFactor;
        if (description) description.style.opacity = 1 - opacityFactor;

        // --- Oscurecer botones Bootstrap ---
        const buttons = document.querySelectorAll('.hero-buttons .btn');
        buttons.forEach(btn => {
            btn.style.opacity = 1 - (opacityFactor * 0.3); // ligera pérdida de opacidad
            btn.style.backgroundColor = `rgba(0, 0, 0, ${0.2 + (0.6 * opacityFactor)})`; 
            btn.style.borderColor = `rgba(0, 0, 0, ${0.3 + (0.6 * opacityFactor)})`;
            btn.style.color = `rgb(${255 - (200 * opacityFactor)}, ${255 - (200 * opacityFactor)}, ${255 - (200 * opacityFactor)})`;
        });
    }
});







// Animación de typing para el título del hero (opcional)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Contador animado para estadísticas (si se añaden)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Lazy loading para imágenes (si se añaden más imágenes)
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Efecto de hover para las cards
document.querySelectorAll('.service-card, .tech-card, .project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Validación del formulario de contacto
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();
        
        // Validaciones básicas
        if (!nombre || !email || !mensaje) {
            showNotification('Por favor, completa todos los campos', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Por favor, ingresa un email válido', 'error');
            return;
        }
        
        // Simular envío del formulario
        showNotification('¡Mensaje enviado correctamente! Te contactaré pronto.', 'success');
        contactForm.reset();
    });
}

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Estilos para la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        font-weight: 600;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
    `;
    
    // Colores según el tipo
    switch(type) {
        case 'success':
            notification.style.background = '#10b981';
            break;
        case 'error':
            notification.style.background = '#ef4444';
            break;
        default:
            notification.style.background = '#3b82f6';
    }
    
    document.body.appendChild(notification);
    
    // Mostrar notificación
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Ocultar notificación después de 3 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Efecto de partículas en el hero (opcional y sutil)
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(96, 165, 250, 0.3);
            border-radius: 50%;
            pointer-events: none;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        hero.appendChild(particle);
    }
}

// CSS para la animación de partículas
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0; }
        50% { transform: translateY(-20px) rotate(180deg); opacity: 1; }
    }
`;
document.head.appendChild(particleStyle);

// Inicializar partículas cuando la página carga
window.addEventListener('load', () => {
    createParticles();
});

// Efecto de escritura para elementos específicos
document.addEventListener('DOMContentLoaded', () => {
    // Añadir clase visible a elementos que ya están en viewport
    const elementsInView = document.querySelectorAll('.fade-in-scroll');
    elementsInView.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
        }
    });
});

// Preloader simple (opcional)
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

// Scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border: none;
    border-radius: 50%;
    background: var(--secondary-blue);
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effect para el botón de scroll to top
scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'scale(1.1)';
    scrollTopBtn.style.background = 'var(--primary-blue)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'scale(1)';
    scrollTopBtn.style.background = 'var(--secondary-blue)';
});

