document.addEventListener('DOMContentLoaded', function() {
    // Menú móvil
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu ul');
    
    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
    });
    
    // Cerrar menú al hacer clic en un enlace
    const menuLinks = document.querySelectorAll('.menu ul li a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                menu.classList.remove('active');
            }
            
            // Marcar enlace activo
            menuLinks.forEach(item => item.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Scroll suave para enlaces
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Cambiar estilo del header al hacer scroll
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
        } else {
            header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Formulario de contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Aquí iría la lógica para enviar el formulario
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            // Simulación de envío
            console.log('Formulario enviado:', { name, email, message });
            
            // Mostrar mensaje de éxito
            alert('Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.');
            
            // Resetear formulario
            contactForm.reset();
        });
    }
    
    // Animación para las cards al aparecer en el viewport
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.step, .contribution-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.2;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Establecer propiedades iniciales para la animación
    document.querySelectorAll('.step, .contribution-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Ejecutar al cargar la página
/********************************** */
// Submenú para móviles
const hasSubmenu = document.querySelector('.has-submenu');
if (hasSubmenu && window.innerWidth <= 768) {
    hasSubmenu.addEventListener('click', function(e) {
        if (e.target.tagName === 'A') {
            e.preventDefault();
            const submenu = this.querySelector('.submenu');
            submenu.style.maxHeight = submenu.style.maxHeight === '0px' ? '200px' : '0px';
        }
    });
}

// Cerrar submenú al hacer clic en un enlace
document.querySelectorAll('.submenu a').forEach(link => {
    link.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            const submenu = this.closest('.submenu');
            submenu.style.maxHeight = '0';
        }
    });
});

/*********************************** */
/*****************MODALES SERVICIOS ***************/

// Obtener todos los botones que abren modales
    const activityBtns = document.querySelectorAll('.activities-btn');
    
    // Añadir evento click a cada botón
    activityBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            modal.style.display = "block";
            
            // Deshabilitar scroll del body cuando el modal está abierto
            document.body.style.overflow = "hidden";
        });
    });
    
    // Cerrar modal al hacer clic en la X
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.style.display = "none";
            document.body.style.overflow = "auto";
        });
    });
    
    // Cerrar modal al hacer clic fuera del contenido
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });
    
    // Cerrar modal con tecla ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === "Escape") {
            const modals = document.querySelectorAll('.modal');
            modals.forEach(modal => {
                if (modal.style.display === "block") {
                    modal.style.display = "none";
                    document.body.style.overflow = "auto";
                }
            });
        }
    });

/*************FIN MODALES SERVICIOS*********** */



/********CLIENTES********************** */
  const slides = document.querySelectorAll('.client-slide');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const dotsContainer = document.querySelector('.carousel-dots');
    
    let currentIndex = 0;
    
    // Crear puntos de navegación
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
        dotsContainer.appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.carousel-dot');
    
    // Mostrar slide actual
    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        
        // Actualizar puntos activos
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }
    
    function goToSlide(index) {
        currentIndex = index;
        showSlide(currentIndex);
    }
    
    // Event listeners
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex > 0) ? currentIndex - 1 : slides.length - 1;
        showSlide(currentIndex);
    });
    
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex < slides.length - 1) ? currentIndex + 1 : 0;
        showSlide(currentIndex);
    });
    
    // Auto-rotación (opcional)
    let autoSlide = setInterval(() => {
        nextBtn.click();
    }, 3000);
    
    const carousel = document.querySelector('.clients-carousel');
    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });
    
    carousel.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
            nextBtn.click();
        }, 3000);
    });
    
    // Iniciar carrusel
    showSlide(currentIndex);
/************FIN CLIENTES************************ */


});





// WhatsApp Button Functionality
document.querySelector('.fa-whatsapp').closest('a').addEventListener('click', function(e) {
    if (!confirm('¿Desea comunicarse con nosotros por WhatsApp?')) {
        e.preventDefault();
    }
});

// Form Submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Aquí iría la lógica para enviar el formulario
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    console.log('Formulario enviado:', { name, email, message });
    alert('Gracias por tu mensaje. Nos pondremos en contacto contigo pronto.');
    this.reset();
});

// Confirmación antes de abrir el cliente de email
document.querySelector('.email-link').addEventListener('click', function(e) {
    if (!confirm('¿Desea abrir su cliente de correo para contactarnos?')) {
        e.preventDefault();
    }
});


/********correo */
// Inicializa EmailJS con tu User ID
//(function() {
  //  emailjs.init("TU_USER_ID_DE_EMAILJS"); // Reemplaza con tu ID real
//})();

document.getElementById('contact-form').addEventListener('submit', function(e) {
    // Validación adicional si necesitas
    const email = document.getElementById('email').value;
    if (!email.includes('@')) {
        alert('Por favor ingrese un correo electrónico válido');
        e.preventDefault();
        return;
    }
    
    // Opcional: Mostrar mensaje de carga
    const submitBtn = this.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    
    // El envío real lo maneja Formsubmit automáticamente
});
/****************fin Correo */