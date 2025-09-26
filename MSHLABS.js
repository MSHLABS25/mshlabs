// Complete MSH Labs JavaScript with all functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initLoadingScreen();
    initNavigation();
    initAnimations();
    initChatWidget();
    initFAQ();
    initTypewriter();
    initScrollEffects();
    initParticles();
    initBackToTop();
});

// Loading Screen
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    
    // Simulate loading process
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.visibility = 'hidden';
        document.body.style.overflow = 'auto';
    }, 2000);
}

// Enhanced Navigation with New Mobile Menu
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileClose = document.getElementById('mobileClose');
    const mobileBackdrop = document.getElementById('mobileBackdrop');
    const header = document.getElementById('siteHeader');
    const navLinks = document.querySelectorAll('.nav-link, .mobile-link');

    // Mobile menu toggle with enhanced animation
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.add('open');
            mobileBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    // Close mobile menu
    function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        mobileBackdrop.classList.remove('active');
        document.body.style.overflow = '';
    }

    if (mobileClose) {
        mobileClose.addEventListener('click', closeMobileMenu);
    }

    if (mobileBackdrop) {
        mobileBackdrop.addEventListener('click', closeMobileMenu);
    }

    // Close mobile menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Header scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                closeMobileMenu();
            }
        });
    });

    // Start Project button
    const startProjectBtn = document.getElementById('startProject');
    if (startProjectBtn) {
        startProjectBtn.addEventListener('click', () => {
            document.querySelector('#contact').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Learn More button
    const learnMoreBtn = document.getElementById('learnMore');
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', () => {
            document.querySelector('#about').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Escape key to close mobile menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeMobileMenu();
            const chatWidget = document.querySelector('.chat-widget');
            if (chatWidget.classList.contains('active')) {
                chatWidget.classList.remove('active');
            }
        }
    });
}

// Animations
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.service-card, .portfolio-card, .feature-item, .contact-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Enhanced Chat Widget with Complete Knowledge Base and Abusive Words Filter
function initChatWidget() {
    const chatToggle = document.getElementById('chatToggle');
    const chatContainer = document.getElementById('chatContainer');
    const chatClose = document.getElementById('chatClose');
    const chatSend = document.getElementById('chatSend');
    const chatInput = document.getElementById('chatInput');
    const chatMessages = document.getElementById('chatMessages');

    if (!chatToggle) return;

    // Complete knowledge base from old chatbot + enhanced data + abusive words filter
    const qa = [
        // Abusive words filter - should be first to catch them early
        {q:/fuck|fuck you|motherfucker|bastard|asshole|bitch|shit|damn|stupid|idiot|dumb|retard|nigga|nigger|hell no|screw you|piss off|bloody hell/i, a:"I'm here to help you in a respectful and professional manner. Please refrain from using offensive language. Let's maintain a positive conversation about how I can assist you with MSH Labs services. 😊"},
        
        // Regular knowledge base
        {q:/who.*founder|who.*ceo|founder|ceo/i, a:"Founder & CEO: Muhsin (Muhsin Salihu Hassan). He leads product & AI at MSH Labs with over 5 years of experience in software development."},
        {q:/what.*msh labs|what.*do you do|who are you/i, a:"MSH Labs builds intelligent websites, mobile apps, AI tools and chatbots to solve real problems. We transform ideas into digital reality!"},
        {q:/services|what services|offer/i, a:"We offer Elite Software Development, Full-Stack Web Solutions, Mobile Applications, AI Integration, and Chatbot Development."},
        {q:/contact|how.*contact|reach|phone|number/i, a:"Contact us via:\n• WhatsApp: https://wa.me/2347084315679\n• Telegram: https://t.me/MSHlabs\n• Email: mshlabs25@gmail.com\n• Phone: +234 708 431 5679"},
        {q:/portfolio|examples|work|projects/i, a:"Our portfolio showcases innovative projects including web applications, mobile apps, and AI solutions. New items are added regularly!"},
        {q:/chatbot|bot|ai.*assistant/i, a:"Yes! We design and build intelligent chatbots for websites, Telegram, WhatsApp, Slack, and custom platforms with advanced AI capabilities."},
        {q:/technologies|tech stack|tools|framework/i, a:"We use React, Next.js, Node.js, Python, Django, Flask, Docker, React Native, Flutter, and various AI/ML frameworks."},
        {q:/pricing|cost|price|how much|budget/i, a:"Pricing depends on project scope. We offer competitive rates starting from $500 for basic websites to $5000+ for complex platforms. Contact for a custom quote!"},
        {q:/timeframe|deadline|how long|duration/i, a:"• Basic website: 1-2 weeks\n• Web application: 3-8 weeks\n• Mobile app: 4-12 weeks\n• AI integration: 2-6 weeks"},
        {q:/hosting|maintenance|support|after.*launch/i, a:"We provide full hosting solutions, ongoing maintenance, and 24/7 support packages to keep your project running smoothly."},
        {q:/website|web.*development|site/i, a:"We create responsive, fast, and SEO-optimized websites using modern technologies. From simple landing pages to complex web applications."},
        {q:/mobile.*app|ios|android|flutter|react native/i, a:"We develop cross-platform and native mobile apps for iOS and Android using React Native, Flutter, Swift, and Kotlin."},
        {q:/ai.*integration|machine learning|ml|artificial intelligence/i, a:"We integrate AI features like chatbots, recommendation systems, image recognition, and predictive analytics into your projects."},
        {q:/whatsapp|wa\.me/i, a:"WhatsApp: https://wa.me/2347084315679 - Message us directly for quick responses!"},
        {q:/telegram|t\.me/i, a:"Telegram: https://t.me/MSHlabs - Join our channel for updates and discussions."},
        {q:/email|gmail|outlook/i, a:"Email: mshlabs25@gmail.com - Send us detailed project requirements for comprehensive proposals."},
        {q:/tiktok/i, a:"TikTok: https://vm.tiktok.com/ZSHncST27dfVg-ABG59/ - Follow us for tech tips and project showcases!"},
        {q:/youtube/i, a:"YouTube: https://www.youtube.com/@msh-labs - Subscribe for tutorials and project demos."},
        {q:/instagram|ig|insta/i, a:"Instagram: https://www.instagram.com/msh.labs - Follow for behind-the-scenes and updates."},
        {q:/facebook|fb/i, a:"Facebook: https://www.facebook.com/profile.php?id=61570805417087 - Like our page for news."},
        {q:/twitter|x\.com/i, a:"Twitter: https://x.com/hmuhsin481 - Follow for tech insights and announcements."},
        {q:/experience|years|how long.*business/i, a:"MSH Labs has been delivering quality solutions since 2020 with a team of experienced developers and designers."},
        {q:/team|developers|designers|size/i, a:"We have a dedicated team of 5+ professionals including full-stack developers, UI/UX designers, and AI specialists."},
        {q:/process|workflow|how.*work/i, a:"Our process: 1) Discovery 2) Design 3) Development 4) Testing 5) Deployment 6) Support. We maintain transparent communication throughout."},
        {q:/guarantee|warranty|quality|assurance/i, a:"We offer 3-month post-launch support guarantee, code quality assurance, and unlimited revisions during development."},
        {q:/hello|hi|hey|greetings/i, a:"Hello! 👋 I'm MSH Assistant, your customer care robot. How can I help you today?"},
        {q:/thank|thanks|appreciate/i, a:"You're welcome! 😊 Is there anything else I can help you with?"},
        {q:/bye|goodbye|see you|farewell/i, a:"Goodbye! 👋 Feel free to reach out anytime. Have a great day!"}
    ];

    // Toggle chat window
    chatToggle.addEventListener('click', () => {
        document.querySelector('.chat-widget').classList.toggle('active');
        if (chatInput) chatInput.focus();
    });

    // Close chat
    if (chatClose) {
        chatClose.addEventListener('click', () => {
            document.querySelector('.chat-widget').classList.remove('active');
        });
    }

    // Send message function
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;

        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';

        // Simulate typing indicator
        const typingIndicator = addTypingIndicator();
        
        // Simulate bot response after delay
        setTimeout(() => {
            typingIndicator.remove();
            const response = getBotResponse(message);
            addMessage(response, 'bot');
        }, 1000 + Math.random() * 1000);
    }

    // Add typing indicator
    function addTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <p>MSH Assistant is typing...</p>
        `;
        chatMessages.appendChild(typingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return typingDiv;
    }

    // Send message on button click
    if (chatSend) {
        chatSend.addEventListener('click', sendMessage);
    }

    // Send message on Enter key
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageP = document.createElement('p');
        // Replace URLs with clickable links
        const textWithLinks = text.replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank">$1</a>');
        messageP.innerHTML = textWithLinks.replace(/\n/g, '<br>');
        
        messageDiv.appendChild(messageP);
        chatMessages.appendChild(messageDiv);
        
        // Scroll to bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Enhanced bot response system with abusive words detection
    function getBotResponse(input) {
        input = input.toLowerCase();

        // Find matching question in knowledge base
        for (let item of qa) {
            if (item.q.test(input)) {
                return item.a;
            }
        }

        // Default response
        const defaults = [
            "I'm not sure I understand. Could you please rephrase your question?",
            "That's an interesting question! Could you provide more details?",
            "I'd love to help with that! Can you elaborate a bit more?",
            "Let me connect you with our team for detailed assistance on this."
        ];
        return defaults[Math.floor(Math.random() * defaults.length)];
    }

    // Auto-open chat on page load after delay
    setTimeout(() => {
        if (!document.querySelector('.chat-widget').classList.contains('active')) {
            addMessage("👋 Welcome to MSH Labs! I'm here to help you learn about our services. Feel free to ask me anything!", 'bot');
        }
    }, 5000);
}

// FAQ Accordion
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        
        header.addEventListener('click', () => {
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// Typewriter Effect
function initTypewriter() {
    const typewriteElement = document.querySelector('.typewrite');
    if (!typewriteElement) return;

    const texts = JSON.parse(typewriteElement.getAttribute('data-text') || '[]');
    let currentTextIndex = 0;
    let currentCharIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentText = texts[currentTextIndex];

        if (isDeleting) {
            typewriteElement.textContent = currentText.substring(0, currentCharIndex - 1);
            currentCharIndex--;
            typingSpeed = 50;
        } else {
            typewriteElement.textContent = currentText.substring(0, currentCharIndex + 1);
            currentCharIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && currentCharIndex === currentText.length) {
            isDeleting = true;
            typingSpeed = 1000; // Pause at end
        } else if (isDeleting && currentCharIndex === 0) {
            isDeleting = false;
            currentTextIndex = (currentTextIndex + 1) % texts.length;
            typingSpeed = 500; // Pause before starting next
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing effect
    setTimeout(type, 1000);
}

// Scroll Effects
function initScrollEffects() {
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero-bg');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Particles Background
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }

    function createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random properties
        const size = Math.random() * 3 + 1;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: rgba(106, 13, 173, 0.5);
            position: absolute;
            top: ${posY}%;
            left: ${posX}%;
            border-radius: 50%;
            animation: floatParticle ${duration}s linear infinite ${delay}s;
        `;
        
        container.appendChild(particle);
    }

    // Add CSS for particle animation
    if (!document.querySelector('#particle-styles')) {
        const style = document.createElement('style');
        style.id = 'particle-styles';
        style.textContent = `
            @keyframes floatParticle {
                0% {
                    transform: translate(0, 0) rotate(0deg);
                    opacity: 0;
                }
                10% {
                    opacity: 1;
                }
                90% {
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Error handling for better user experience
window.addEventListener('error', function(e) {
    console.error('Error occurred:', e.error);
});

// Performance optimization - Lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is fully loaded
window.addEventListener('load', lazyLoadImages);