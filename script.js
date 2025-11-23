// Smooth scroll para los enlaces del menú
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
        
        // Efecto de aparición al hacer scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = `fadeIn 1s ease-in forwards`;
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observar elementos para animación
              // Observar elementos para animación
        document.querySelectorAll('.service-card, .about-content, .testimonial-card').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });

const userNumber = '59173560795'; // Reemplaza con tu número de WhatsApp (código de país + número)

function openWhatsApp(service) {
const message = encodeURIComponent(`Hola, estoy interesado en: ${service}`);
window.open(`https://wa.me/${userNumber}?texthola${message}`, '_blank');
}