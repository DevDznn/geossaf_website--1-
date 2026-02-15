// انتظار تحميل المستند بالكامل
document.addEventListener('DOMContentLoaded', function() {
    // تفعيل القائمة المتنقلة
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // إغلاق القائمة المتنقلة عند النقر على رابط
    const navLinksItems = document.querySelectorAll('.nav-links a');
    navLinksItems.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.classList.remove('active');
        });
    });
    
    // تأثير التمرير لشريط التنقل
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // زر التمرير للأعلى
        const scrollToTop = document.querySelector('.scroll-to-top');
        if (window.scrollY > 300) {
            scrollToTop.classList.add('active');
        } else {
            scrollToTop.classList.remove('active');
        }
        
        // تأثيرات التمرير للعناصر
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    });
    
    // زر التمرير للأعلى
    const scrollToTop = document.querySelector('.scroll-to-top');
    if (scrollToTop) {
        scrollToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // تفعيل معرض الصور
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').getAttribute('src');
            const lightbox = document.createElement('div');
            lightbox.classList.add('lightbox');
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <span class="close-lightbox">&times;</span>
                    <img src="${imgSrc}" alt="صورة معرض">
                </div>
            `;
            document.body.appendChild(lightbox);
            
            // إغلاق معرض الصور
            const closeLightbox = document.querySelector('.close-lightbox');
            closeLightbox.addEventListener('click', function() {
                document.body.removeChild(lightbox);
            });
            
            // إغلاق معرض الصور عند النقر خارج الصورة
            lightbox.addEventListener('click', function(e) {
                if (e.target === this) {
                    document.body.removeChild(lightbox);
                }
            });
        });
    });
    
    // تحقق من نموذج الاتصال مع دعم اللغات المتعددة
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // التحقق من الحقول
            let isValid = true;
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            // الحصول على الترجمات من مدير اللغات
            const currentLang = languageManager ? languageManager.getCurrentLanguage() : 'ar';
            
            if (name.value.trim() === '') {
                isValid = false;
                showError(name, getTranslation('nameRequired', currentLang));
            } else {
                removeError(name);
            }
            
            if (email.value.trim() === '') {
                isValid = false;
                showError(email, getTranslation('emailRequired', currentLang));
            } else if (!isValidEmail(email.value)) {
                isValid = false;
                showError(email, getTranslation('emailInvalid', currentLang));
            } else {
                removeError(email);
            }
            
            if (message.value.trim() === '') {
                isValid = false;
                showError(message, getTranslation('messageRequired', currentLang));
            } else {
                removeError(message);
            }
            
            if (isValid) {
                // إظهار رسالة نجاح
                const successMessage = document.createElement('div');
                successMessage.classList.add('success-message');
                successMessage.textContent = getTranslation('successMessage', currentLang);
                contactForm.appendChild(successMessage);
                
                // إعادة تعيين النموذج
                contactForm.reset();
                
                // إزالة رسالة النجاح بعد 5 ثوانٍ
                setTimeout(() => {
                    if (contactForm.contains(successMessage)) {
                        contactForm.removeChild(successMessage);
                    }
                }, 5000);
            }
        });
    }
    
    // دالة للحصول على الترجمة
    function getTranslation(key, lang) {
        const translations = {
            ar: {
                nameRequired: 'يرجى إدخال الاسم',
                emailRequired: 'يرجى إدخال البريد الإلكتروني',
                emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح',
                messageRequired: 'يرجى إدخال الرسالة',
                successMessage: 'تم إرسال رسالتك بنجاح، سنتواصل معك قريباً!'
            },
            en: {
                nameRequired: 'Please enter your name',
                emailRequired: 'Please enter your email',
                emailInvalid: 'Please enter a valid email',
                messageRequired: 'Please enter your message',
                successMessage: 'Your message has been sent successfully, we will contact you soon!'
            }
        };
        
        return translations[lang] && translations[lang][key] ? translations[lang][key] : translations['ar'][key];
    }
    
    // دالة للتحقق من صحة البريد الإلكتروني
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // دالة لإظهار رسالة خطأ
    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorMessage = document.createElement('div');
        errorMessage.classList.add('error-message');
        errorMessage.textContent = message;
        
        // إزالة أي رسائل خطأ سابقة
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            formGroup.removeChild(existingError);
        }
        
        formGroup.appendChild(errorMessage);
        input.classList.add('error');
    }
    
    // دالة لإزالة رسالة الخطأ
    function removeError(input) {
        const formGroup = input.parentElement;
        const existingError = formGroup.querySelector('.error-message');
        if (existingError) {
            formGroup.removeChild(existingError);
        }
        input.classList.remove('error');
    }
    
    // تحميل الفيديو بشكل متأخر
    const videos = document.querySelectorAll('video[data-src]');
    videos.forEach(video => {
        const src = video.getAttribute('data-src');
        video.setAttribute('src', src);
        video.load();
    });
    
    // تحسين أداء الفيديو
    const allVideos = document.querySelectorAll('video');
    allVideos.forEach(video => {
        // إيقاف الفيديو مؤقتاً عند عدم الرؤية
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play();
                } else {
                    video.pause();
                }
            });
        });
        observer.observe(video);
    });
    
    // تحسين تجربة المستخدم - تحميل الصور بشكل تدريجي
    const images = document.querySelectorAll('img[data-src]');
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
    
    images.forEach(img => imageObserver.observe(img));
    
    // إضافة تأثيرات تفاعلية للبطاقات
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
        });
    });
    
    // تحسين الأداء - تأخير تحميل المحتوى غير الضروري
    setTimeout(() => {
        // تحميل الخطوط الإضافية
        const link = document.createElement('link');
        link.href = 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap';
        link.rel = 'stylesheet';
        document.head.appendChild(link);
    }, 2000);
});
