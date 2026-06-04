/**
 * She Can Foundation - Main Javascript
 * Author: Antigravity AI
 * Description: Implements interactive elements, theme management, animations, and form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. PRELOADER
    // -------------------------------------------------------------
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 400); // match CSS transition speed
        });
        
        // Fallback in case load event takes too long
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 400);
        }, 3000);
    }

    // -------------------------------------------------------------
    // 2. THEME CONTROLLER (Dark / Light Mode)
    // -------------------------------------------------------------
    const themeToggle = document.getElementById('theme-toggle');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }

    // -------------------------------------------------------------
    // 3. RESPONSIVE MOBILE MENU
    // -------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    
    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navLinks.classList.toggle('active');
            
            // Toggle hamburger icon between bars and times (close)
            const icon = mobileToggle.querySelector('i');
            if (icon) {
                if (navLinks.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });

        // Close menu if clicked outside
        document.addEventListener('click', (e) => {
            if (navLinks.classList.contains('active') && !navLinks.contains(e.target) && e.target !== mobileToggle) {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        });
    }

    // -------------------------------------------------------------
    // 4. SCROLL PROGRESS INDICATOR & HEADER SCROLL EFFECT
    // -------------------------------------------------------------
    const header = document.querySelector('header');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        // Calculate scroll progress percentage
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        document.documentElement.style.setProperty('--scroll-progress', `${scrollPercent}%`);
        
        // Sticky Header shrink
        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back-to-Top button display
        if (scrollTop > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // -------------------------------------------------------------
    // 5. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
    // -------------------------------------------------------------
    const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right');
    
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const animationObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('show');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        animatedElements.forEach(el => {
            animationObserver.observe(el);
        });
    } else {
        // Fallback if IntersectionObserver is not supported
        animatedElements.forEach(el => el.classList.add('show'));
    }

    // -------------------------------------------------------------
    // 6. TESTIMONIALS CAROUSEL (Programs Page)
    // -------------------------------------------------------------
    const carouselTrack = document.getElementById('testimonial-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const slides = document.querySelectorAll('.testimonial-slide');
    
    if (carouselTrack && prevBtn && nextBtn && slides.length > 0) {
        let currentIndex = 0;
        
        const updateCarousel = () => {
            carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
        };
        
        nextBtn.addEventListener('click', () => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        });
        
        prevBtn.addEventListener('click', () => {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel();
        });

        // Swipe support or automatic transition (optional)
        let autoPlay = setInterval(() => {
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel();
        }, 6000);

        // Pause autoplay on hover/interaction
        const carouselContainer = document.querySelector('.testimonial-carousel');
        if (carouselContainer) {
            carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlay));
            carouselContainer.addEventListener('mouseleave', () => {
                autoPlay = setInterval(() => {
                    currentIndex = (currentIndex + 1) % slides.length;
                    updateCarousel();
                }, 6000);
            });
        }
    }

    // -------------------------------------------------------------
    // 7. DONATION CALCULATOR SLIDER (Get Involved Page)
    // -------------------------------------------------------------
    const donationSlider = document.getElementById('donation-slider');
    const donationDisplay = document.getElementById('donation-amount-display');
    const donationImpact = document.getElementById('donation-impact-statement');
    const presets = document.querySelectorAll('.donation-preset-val');
    
    // Impact texts mapping to donation amounts
    const impacts = [
        { min: 10, max: 24, text: "provides study material & textbook sets to 1 child in school." },
        { min: 25, max: 49, text: "supplies safety kits, health materials, and sanitary resources to 3 women." },
        { min: 50, max: 99, text: "supports 1 woman in attending a month-long vocational/technical course." },
        { min: 100, max: 249, text: "sponsors full business starter kits and mentoring for 2 female micro-entrepreneurs." },
        { min: 250, max: 500, text: "funds digital classrooms and laptops for 10 students in rural community centers." }
    ];

    const getImpactText = (val) => {
        const matching = impacts.find(item => val >= item.min && val <= item.max);
        return matching ? matching.text : "funds direct empowerment campaigns in high-need locations.";
    };

    const updateDonationDetails = (value) => {
        if (donationDisplay) donationDisplay.textContent = `$${value}`;
        if (donationImpact) donationImpact.textContent = getImpactText(value);
        
        // Sync presets highlight
        presets.forEach(p => {
            const pVal = parseInt(p.getAttribute('data-value'), 10);
            if (pVal === value) {
                p.classList.add('active');
            } else {
                p.classList.remove('active');
            }
        });
    };

    if (donationSlider) {
        donationSlider.addEventListener('input', (e) => {
            updateDonationDetails(parseInt(e.target.value, 10));
        });
    }

    if (presets.length > 0) {
        presets.forEach(p => {
            p.addEventListener('click', () => {
                const val = parseInt(p.getAttribute('data-value'), 10);
                if (donationSlider) donationSlider.value = val;
                updateDonationDetails(val);
            });
        });
    }

    // Set initial donation amount display
    if (donationSlider) {
        updateDonationDetails(parseInt(donationSlider.value, 10));
    }

    // -------------------------------------------------------------
    // 8. FAQ ACCORDION (Contact Us Page)
    // -------------------------------------------------------------
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentElement;
            
            // Toggle active state
            item.classList.toggle('active');
            
            // Close other items
            const siblingItems = document.querySelectorAll('.faq-item');
            siblingItems.forEach(sib => {
                if (sib !== item) {
                    sib.classList.remove('active');
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 9. FORM VALIDATIONS & SUCCESS ANIMATIONS
    // -------------------------------------------------------------
    const handleFormSubmit = (formId, successMsgId) => {
        const form = document.getElementById(formId);
        const successMsg = document.getElementById(successMsgId);
        
        if (form && successMsg) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Form validation is passed due to HTML5 attributes (required, pattern)
                // Trigger button loading feedback
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn ? submitBtn.innerHTML : 'Submit';
                
                if (submitBtn) {
                    submitBtn.disabled = true;
                    submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Processing...';
                }
                
                // Simulate server response delay
                setTimeout(() => {
                    form.reset();
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                    }
                    
                    // Show success block with sliding animation
                    successMsg.style.display = 'block';
                    successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    
                    // Auto-hide success message after 5 seconds
                    setTimeout(() => {
                        successMsg.style.opacity = '0';
                        setTimeout(() => {
                            successMsg.style.display = 'none';
                            successMsg.style.opacity = '1';
                        }, 500);
                    }, 5000);

                    // Re-calculate donation displays if form reset on donation page
                    if (donationSlider) {
                        updateDonationDetails(parseInt(donationSlider.value, 10));
                    }
                }, 1500);
            });
        }
    };

    // Initialize forms
    handleFormSubmit('volunteer-form', 'volunteer-success');
    handleFormSubmit('contact-form', 'contact-success');
    handleFormSubmit('donation-form', 'donation-success');
});
