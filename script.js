// Configurações do WhatsApp
const WHATSAPP_NUMBER = '5511999999999'; // Substitua pelo número real (com código do país)
const WHATSAPP_MESSAGE_PREFIX = 'Olá! Gostaria de fazer um pedido:\n\n';

// Função para formatar mensagem do WhatsApp
function formatWhatsAppMessage(produto, preco) {
    const message = `${WHATSAPP_MESSAGE_PREFIX}🍰 *${produto}*\n💰 Preço: R$ ${preco},00\n\nPoderia me informar sobre disponibilidade e forma de entrega?\n\nObrigado!`;
    return encodeURIComponent(message);
}

// Função para abrir WhatsApp
function openWhatsApp(produto, preco) {
    const message = formatWhatsAppMessage(produto, preco);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    window.open(whatsappURL, '_blank');
}

// Event listeners para botões dos produtos
document.addEventListener('DOMContentLoaded', function() {
    // Botões dos produtos
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function() {
            const produto = this.getAttribute('data-produto');
            const preco = this.getAttribute('data-preco');
            openWhatsApp(produto, preco);
        });
    });

    // Botão principal de contato
    const whatsappContato = document.getElementById('whatsapp-contato');
    if (whatsappContato) {
        whatsappContato.addEventListener('click', function(e) {
            e.preventDefault();
            const message = encodeURIComponent('Olá! Gostaria de conhecer mais sobre suas tortas salgadas. Poderia me enviar o cardápio completo?\n\nObrigado!');
            const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
            window.open(whatsappURL, '_blank');
        });
    }

    // Smooth scrolling para links de navegação
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Efeito de scroll no header
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // Animação de entrada dos elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animatedElements = document.querySelectorAll('.produto-card, .contato-card, .sobre-text, .sobre-image');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });

    // Validação e feedback visual
    const buttons = document.querySelectorAll('.btn-whatsapp, .btn-whatsapp-main, .cta-button');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Loading state para botões do WhatsApp
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Abrindo...';
            this.disabled = true;
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
            }, 2000);
        });
    });
});

// Função para detectar dispositivo móvel
function isMobile() {
    return window.innerWidth <= 768;
}

// Ajustar comportamento para mobile
if (isMobile()) {
    // Melhorar experiência touch
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    // Ajustar tamanho de fonte dinamicamente
    const adjustFontSize = () => {
        const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
        const fontSize = Math.max(14, Math.min(18, vw / 25));
        document.documentElement.style.fontSize = fontSize + 'px';
    };
    
    adjustFontSize();
    window.addEventListener('resize', adjustFontSize);
}

// Preloader simples
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Função para analytics (opcional)
function trackWhatsAppClick(produto) {
    // Aqui você pode adicionar código para rastrear cliques
    console.log(`WhatsApp clicked for: ${produto}`);
    
    // Exemplo com Google Analytics (descomente se usar)
    // gtag('event', 'whatsapp_click', {
    //     'event_category': 'engagement',
    //     'event_label': produto
    // });
}

