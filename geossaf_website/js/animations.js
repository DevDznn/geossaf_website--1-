// ملف التأثيرات الحركية الإضافية
document.addEventListener('DOMContentLoaded', function() {
    // تأثيرات الظهور عند التمرير
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.fade-in, .slide-in, .zoom-in, .bounce-in');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.classList.add('active');
            }
        });
    };
    
    // تفعيل التأثيرات عند التمرير
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // تفعيل التأثيرات عند تحميل الصفحة
    
    // تأثير الشعار المتحرك
    const logo = document.querySelector('.logo img');
    if (logo) {
        logo.addEventListener('mouseenter', function() {
            this.classList.add('pulse');
            setTimeout(() => {
                this.classList.remove('pulse');
            }, 1000);
        });
    }
    
    // تأثير الأزرار
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('btn-hover');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('btn-hover');
        });
    });
    
    // تأثير بطاقات الخدمات
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('card-hover');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('card-hover');
        });
    });
    
    // تأثير الأسئلة الشائعة
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon i');
        
        question.addEventListener('click', function() {
            // إغلاق جميع الأسئلة الأخرى
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-answer').style.maxHeight = null;
                    otherItem.querySelector('.faq-icon i').classList.remove('fa-minus');
                    otherItem.querySelector('.faq-icon i').classList.add('fa-plus');
                    otherItem.classList.remove('active');
                }
            });
            
            // فتح/إغلاق السؤال الحالي
            item.classList.toggle('active');
            
            if (item.classList.contains('active')) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.classList.remove('fa-plus');
                icon.classList.add('fa-minus');
            } else {
                answer.style.maxHeight = null;
                icon.classList.remove('fa-minus');
                icon.classList.add('fa-plus');
            }
        });
    });
    
    // تأثير عداد الإحصائيات
    const stats = document.querySelectorAll('.stat-number');
    let counted = false;
    
    function startCounting() {
        if (counted) return;
        
        const statsSection = document.querySelector('.stats-section');
        if (!statsSection) return;
        
        const sectionPosition = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionPosition < windowHeight - 100) {
            counted = true;
            
            stats.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000; // مدة العد بالمللي ثانية
                const increment = target / (duration / 16); // 16ms لكل إطار (60fps)
                let current = 0;
                
                const updateCount = () => {
                    current += increment;
                    if (current < target) {
                        stat.textContent = Math.floor(current);
                        requestAnimationFrame(updateCount);
                    } else {
                        stat.textContent = target;
                    }
                };
                
                updateCount();
            });
        }
    }
    
    window.addEventListener('scroll', startCounting);
    startCounting(); // تحقق عند تحميل الصفحة
    
    // تأثير الصور المتحركة
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.classList.add('gallery-hover');
        });
        
        item.addEventListener('mouseleave', function() {
            this.classList.remove('gallery-hover');
        });
    });
    
    // تأثير التمرير السلس للروابط الداخلية
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // تأثير الخلفية المتحركة للقسم الرئيسي
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        window.addEventListener('scroll', function() {
            const scrollPosition = window.scrollY;
            if (scrollPosition < window.innerHeight) {
                const translateY = scrollPosition * 0.3;
                heroSection.style.backgroundPositionY = `-${translateY}px`;
            }
        });
    }
    
    // تأثير تحميل الصفحة
    const pageLoader = document.querySelector('.page-loader');
    if (pageLoader) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                pageLoader.classList.add('loaded');
                document.body.classList.remove('loading');
                
                setTimeout(() => {
                    pageLoader.style.display = 'none';
                }, 500);
            }, 500);
        });
    }
    
    // تأثير الشريط العلوي عند التمرير
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
    }
    
    // تأثير تكبير الصور عند النقر
    const zoomableImages = document.querySelectorAll('.zoomable');
    zoomableImages.forEach(image => {
        image.addEventListener('click', function() {
            this.classList.toggle('zoomed');
        });
    });
});
