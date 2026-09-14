/* ============================================================
   OSWAGO RESTAURANT - script.js
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {
    initMobileNavigation();
    initActiveNavigation();
    initImageAnimations();
    initFormValidation();
    initSmoothScrolling();
    initEmailJS();
});

function initMobileNavigation() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navLinks = document.getElementById('navLinks');
    if (!hamburgerBtn || !navLinks) return;
    
    hamburgerBtn.addEventListener('click', function() {
        hamburgerBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
        const isExpanded = navLinks.classList.contains('active');
        hamburgerBtn.setAttribute('aria-expanded', isExpanded);
    });
    
    const navLinksItems = navLinks.querySelectorAll('a');
    navLinksItems.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
        });
    });
    
    document.addEventListener('click', function(event) {
        const isClickInsideNav = navLinks.contains(event.target);
        const isClickOnHamburger = hamburgerBtn.contains(event.target);
        if (!isClickInsideNav && !isClickOnHamburger) {
            hamburgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
            hamburgerBtn.setAttribute('aria-expanded', 'false');
        }
    });
}

function initActiveNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.href;
    
    navLinks.forEach(function(link) {
        const linkHref = link.getAttribute('href');
        if (currentPage.endsWith(linkHref)) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
    
    const isHomePage = currentPage.endsWith('/') || currentPage.endsWith('index.html');
    if (isHomePage) {
        navLinks.forEach(function(link) {
            if (link.getAttribute('href') === 'index.html') {
                link.classList.add('active');
            }
        });
    }
}

function initImageAnimations() {
    const animatedImages = document.querySelectorAll('.fade-up');
    if (animatedImages.length === 0) return;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const image = entry.target;
                image.classList.add('visible');
                observer.unobserve(image);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedImages.forEach(function(image) {
        observer.observe(image);
    });
}

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    if (forms.length === 0) return;
    
    forms.forEach(function(form) {
        if (form.id === 'reservationForm') {
            return;
        }
        
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            const isValid = validateForm(form);
            if (isValid) {
                showSuccessMessage(form);
            }
        });
        
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(function(input) {
            input.addEventListener('blur', function() {
                validateInput(input);
            });
            input.addEventListener('input', function() {
                input.classList.remove('error');
            });
        });
    });
}

function validateForm(form) {
    const requiredInputs = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredInputs.forEach(function(input) {
        const isInputValid = validateInput(input);
        if (!isInputValid) {
            isValid = false;
        }
    });
    
    const peopleInput = form.querySelector('input[name="people"]');
    if (peopleInput && peopleInput.value) {
        const peopleCount = parseInt(peopleInput.value);
        if (peopleCount < 1) {
            peopleInput.classList.add('error');
            isValid = false;
            showCustomError(peopleInput, 'Please enter at least 1 person.');
        }
    }
    
    return isValid;
}

function validateInput(input) {
    const value = input.value.trim();
    
    if (input.hasAttribute('required') && value === '') {
        input.classList.add('error');
        return false;
    }
    
    if (input.type === 'email' && value !== '') {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
            input.classList.add('error');
            return false;
        }
    }
    
   if (input.type === 'tel' && value !== '') {
    const digits = value.replace(/\D/g, '');
    // ✅ Check for valid length: 10 digits (starts with 0) OR 12 digits (starts with 255)
    const isValidLength = (digits.length === 10 || digits.length === 12);
    if (!isValidLength) {
        input.classList.add('error');
        return false;
    }
}
    
    input.classList.remove('error');
    return true;
}

function showCustomError(input, message) {
    let errorDiv = input.parentElement.querySelector('.error-message');
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#EF4444';
        errorDiv.style.fontSize = 'var(--font-size-small)';
        errorDiv.style.marginTop = 'var(--spacing-xs)';
        input.parentElement.appendChild(errorDiv);
    }
    errorDiv.textContent = message;
}

function showSuccessMessage(form) {
    const formWrapper = form.parentElement;
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.textContent = '✅ Thank you! Your message has been sent successfully.';
    formWrapper.appendChild(successDiv);
    form.style.display = 'none';
}

function initSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    if (anchorLinks.length === 0) return;
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(event) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                event.preventDefault();
                const headerHeight = document.querySelector('.main-header').offsetHeight || 70;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================================
// EMAILJS - SEND EMAILS (200 FREE/MONTH)
// ==========================================================

function initEmailJS() {
    
    const SERVICE_ID = 'service_l7uj54u';
    const CONTACT_TEMPLATE_ID = 'template_dayzjbs';
    const RESERVATION_TEMPLATE_ID = 'template_f0hqkj4';
    const PUBLIC_KEY = 'iPkzWBLhJXQuf-8t1';
    
    emailjs.init(PUBLIC_KEY);
    
   // ----- CONTACT FORM (WITH PHONE VALIDATION - REQUIRED) -----
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const name = this.querySelector('input[name="name"]');
        const email = this.querySelector('input[name="email"]');
        const phone = this.querySelector('input[name="phone"]');   // ✅ ADDED
        const message = this.querySelector('textarea[name="message"]');
        const subject = this.querySelector('select[name="subject"]');
        
        let isValid = true;
        
        // ----- NAME (Required) -----
        if (!name || name.value.trim() === '') {
            name.classList.add('error');
            isValid = false;
        } else {
            name.classList.remove('error');
        }
        
        // ----- EMAIL (Required) -----
        if (!email || email.value.trim() === '') {
            email.classList.add('error');
            isValid = false;
        } else {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email.value.trim())) {
                email.classList.add('error');
                isValid = false;
            } else {
                email.classList.remove('error');
            }
        }
        
        // ----- PHONE (REQUIRED - 10 or 12 digits) -----
        if (!phone || phone.value.trim() === '') {
            phone.classList.add('error');
            isValid = false;
        } else {
            const digits = phone.value.trim().replace(/\D/g, '');
            const isValidLength = (digits.length === 10 || digits.length === 12);
            if (!isValidLength) {
                phone.classList.add('error');
                isValid = false;
            } else {
                phone.classList.remove('error');
            }
        }
        
        // ----- SUBJECT (Required) -----
        if (!subject || subject.value === '') {
            subject.classList.add('error');
            isValid = false;
        } else {
            subject.classList.remove('error');
        }
        
        // ----- MESSAGE (Required) -----
        if (!message || message.value.trim() === '') {
            message.classList.add('error');
            isValid = false;
        } else {
            message.classList.remove('error');
        }
        
        // ----- STOP if validation fails -----
        if (!isValid) {
            let errorDiv = this.querySelector('.form-error-message');
            if (!errorDiv) {
                errorDiv = document.createElement('div');
                errorDiv.className = 'form-error-message';
                errorDiv.style.backgroundColor = '#EF4444';
                errorDiv.style.color = '#FFFFFF';
                errorDiv.style.padding = '12px 16px';
                errorDiv.style.borderRadius = '8px';
                errorDiv.style.marginBottom = '16px';
                errorDiv.style.textAlign = 'center';
                this.prepend(errorDiv);
            }
            errorDiv.textContent = '⚠️ Please fill in all required fields correctly.';
            return;
        }
        
        // ----- Remove error message if validation passes -----
        const errorDiv = this.querySelector('.form-error-message');
        if (errorDiv) {
            errorDiv.remove();
        }
        
        // ----- Send Email -----
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = '⏳ Sending...';
        submitBtn.disabled = true;
        
        emailjs.sendForm(SERVICE_ID, CONTACT_TEMPLATE_ID, this)
            .then(function() {
                submitBtn.textContent = '✅ Sent Successfully!';
                submitBtn.style.backgroundColor = '#10B981';
                contactForm.reset();
                setTimeout(function() {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                }, 3000);
            })
            .catch(function(error) {
                console.error('❌ EmailJS Error:', error);
                submitBtn.textContent = '❌ Failed. Try Again.';
                submitBtn.style.backgroundColor = '#EF4444';
                setTimeout(function() {
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.backgroundColor = '';
                }, 3000);
            });
    });
}
// ==========================================================
// REAL-TIME ERROR CLEARING - Contact Form
// ==========================================================
// This removes red borders from individual fields as user types

const allContactInputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');

allContactInputs.forEach(function(input) {
    
    input.addEventListener('input', function() {
        
        // If field is empty, do nothing (keep error if it was there)
        if (this.value.trim() === '') {
            return;
        }
        
        // Check which field this is and validate it
        const fieldName = this.getAttribute('name');
        
        // ----- NAME FIELD -----
        if (fieldName === 'name') {
            if (this.value.trim() !== '') {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
        // ----- PHONE FIELD (Contact Form) -----
        if (fieldName === 'phone') {
            const digits = this.value.trim().replace(/\D/g, '');
            // ✅ Check for valid length: 10 digits (starts with 0) OR 12 digits (starts with 255)
            const isValidLength = (digits.length === 10 || digits.length === 12);
            if (isValidLength) {
                this.classList.remove('error');
                removeErrorMessage(this);
            } else {
                this.classList.add('error');
                // Only show error message if user has typed something
                if (this.value.trim() !== '') {
                    let errorMsg = 'Phone number must be 10 digits (e.g., 0750825721) or 12 digits (e.g., +255750825721).';
                    showCustomError(this, errorMsg);
                }
            }
        }
        
        // ----- EMAIL FIELD -----
        if (fieldName === 'email') {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailPattern.test(this.value.trim())) {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
        // ----- SUBJECT FIELD -----
        if (fieldName === 'subject') {
            if (this.value !== '') {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
        // ----- MESSAGE FIELD -----
        if (fieldName === 'message') {
            if (this.value.trim() !== '') {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
        // Also check if the global error message should be removed
        checkAndRemoveGlobalErrorContact();
        
    });
    
});

// Helper function to remove global error message for Contact Form
function checkAndRemoveGlobalErrorContact() {
    const allInputs = document.querySelectorAll('#contactForm input, #contactForm select, #contactForm textarea');
    let allValid = true;
    
    allInputs.forEach(function(input) {
        // Skip if field is empty (we only care about filled fields)
        if (input.value.trim() === '') {
            return;
        }
        
        // Check if any field still has the 'error' class
        if (input.classList.contains('error')) {
            allValid = false;
        }
    });
    
    if (allValid) {
        const globalError = document.querySelector('#contactForm .form-error-message');
        if (globalError) {
            globalError.remove();
        }
    }
}
    
    // ----- RESERVATION FORM -----
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        reservationForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const name = reservationForm.querySelector('input[name="name"]');
            const phone = reservationForm.querySelector('input[name="phone"]');
            const email = reservationForm.querySelector('input[name="email"]');
            const datetime = reservationForm.querySelector('input[name="datetime"]');
            const people = reservationForm.querySelector('input[name="people"]');
            
            let isValid = true;
            
            if (!name || name.value.trim() === '') {
                name.classList.add('error');
                isValid = false;
            } else {
                name.classList.remove('error');
            }
            
          if (!phone || phone.value.trim() === '') {
    phone.classList.add('error');
    isValid = false;
} else {
    const digits = phone.value.trim().replace(/\D/g, '');
    // ✅ Check for valid length: 10 digits (starts with 0) OR 12 digits (starts with 255)
    const isValidLength = (digits.length === 10 || digits.length === 12);
    if (!isValidLength) {
        phone.classList.add('error');
        isValid = false;
    } else {
        phone.classList.remove('error');
    }
}
            
            if (!email || email.value.trim() === '') {
                email.classList.add('error');
                isValid = false;
            } else {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(email.value.trim())) {
                    email.classList.add('error');
                    isValid = false;
                } else {
                    email.classList.remove('error');
                }
            }
            
            if (!datetime || datetime.value === '') {
                datetime.classList.add('error');
                isValid = false;
            } else {
                const selectedDate = new Date(datetime.value);
                const today = new Date();
                 // ✅ ADD THIS LINE:
    const todayWithBuffer = new Date(today.getTime() - 3600000);
    // ✅ CHANGE THIS LINE (replace 'today' with 'todayWithBuffer'):
    if (selectedDate < todayWithBuffer) {
        datetime.classList.add('error');
        isValid = false;
                } else {
                    datetime.classList.remove('error');
                }
            }
            
            if (!people || people.value.trim() === '') {
                people.classList.add('error');
                isValid = false;
            } else {
                const peopleCount = parseInt(people.value);
                if (peopleCount < 1) {
                    people.classList.add('error');
                    isValid = false;
                } else {
                    people.classList.remove('error');
                }
            }
            
            if (!isValid) {
                let errorDiv = reservationForm.querySelector('.form-error-message');
                if (!errorDiv) {
                    errorDiv = document.createElement('div');
                    errorDiv.className = 'form-error-message';
                    errorDiv.style.backgroundColor = '#EF4444';
                    errorDiv.style.color = '#FFFFFF';
                    errorDiv.style.padding = '12px 16px';
                    errorDiv.style.borderRadius = '8px';
                    errorDiv.style.marginBottom = '16px';
                    errorDiv.style.textAlign = 'center';
                    errorDiv.style.fontWeight = 'bold';
                    reservationForm.prepend(errorDiv);
                }
                errorDiv.textContent = '⚠️ Please fill in all required fields correctly.';
                errorDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
                return;
            }
            
            const errorDiv = reservationForm.querySelector('.form-error-message');
            if (errorDiv) {
                errorDiv.remove();
            }
            
            const errorMessages = reservationForm.querySelectorAll('.error-message');
            errorMessages.forEach(function(msg) { msg.remove(); });
            
            const errorInputs = reservationForm.querySelectorAll('.error');
            errorInputs.forEach(function(input) { input.classList.remove('error'); });
            
            const submitBtn = reservationForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = '⏳ Booking...';
            submitBtn.disabled = true;
            
            emailjs.sendForm(SERVICE_ID, RESERVATION_TEMPLATE_ID, reservationForm)
                .then(function() {
                    submitBtn.textContent = '✅ Table Booked!';
                    submitBtn.style.backgroundColor = '#10B981';
                    reservationForm.reset();
                    
                    const formWrapper = reservationForm.parentElement;
                    const successDiv = document.createElement('div');
                    successDiv.style.backgroundColor = '#10B981';
                    successDiv.style.color = '#FFFFFF';
                    successDiv.style.padding = '20px';
                    successDiv.style.borderRadius = '12px';
                    successDiv.style.textAlign = 'center';
                    successDiv.style.marginTop = '20px';
                    successDiv.style.fontSize = '18px';
                    successDiv.style.fontWeight = 'bold';
                    successDiv.innerHTML = '✅ Thank you! Your table has been booked successfully.<br>We will contact you shortly to confirm.';
                    formWrapper.appendChild(successDiv);
                    
                    reservationForm.style.display = 'none';
                    
                    setTimeout(function() {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.backgroundColor = '';
                    }, 3000);
                })
                .catch(function(error) {
                    console.error('❌ EmailJS Error:', error);
                    submitBtn.textContent = '❌ Failed. Try Again.';
                    submitBtn.style.backgroundColor = '#EF4444';
                    setTimeout(function() {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.style.backgroundColor = '';
                    }, 3000);
                });
        });
    }
}
// ==========================================================
// REAL-TIME ERROR CLEARING - Reservation Form
// ==========================================================
// This removes red borders from individual fields as user types

const allReservationInputs = document.querySelectorAll('#reservationForm input, #reservationForm select, #reservationForm textarea');

allReservationInputs.forEach(function(input) {
    
    input.addEventListener('input', function() {
        
        // If field is empty, do nothing (keep error if it was there)
        if (this.value.trim() === '') {
            return;
        }
        
        // Check which field this is and validate it
        const fieldName = this.getAttribute('name');
        
        // ----- NAME FIELD -----
        if (fieldName === 'name') {
            if (this.value.trim() !== '') {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
      // ----- PHONE FIELD -----
if (fieldName === 'phone') {
    const digits = this.value.trim().replace(/\D/g, '');
    // ✅ Check for valid length: 10 digits (starts with 0) OR 12 digits (starts with 255)
    const isValidLength = (digits.length === 10 || digits.length === 12);
    if (isValidLength) {
        this.classList.remove('error');
        removeErrorMessage(this);
    } else {
        this.classList.add('error');
        // Show appropriate error message
        let errorMsg = 'Phone number must be 10 digits (e.g., 0750825721) or 12 digits (e.g., +255750825721).';
        showCustomError(this, errorMsg);
    }
}
        
        // ----- EMAIL FIELD -----
        if (fieldName === 'email') {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailPattern.test(this.value.trim())) {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
        // ----- DATETIME FIELD -----
        if (fieldName === 'datetime') {
            const selectedDate = new Date(this.value);
            const today = new Date();
            const todayWithBuffer = new Date(today.getTime() - 3600000);
            if (selectedDate >= todayWithBuffer) {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
        // ----- PEOPLE FIELD -----
        if (fieldName === 'people') {
            const num = parseInt(this.value);
            if (num >= 1) {
                this.classList.remove('error');
                removeErrorMessage(this);
            }
        }
        
        // Also check if the global error message should be removed
        checkAndRemoveGlobalError();
        
    });
    
});

// Helper function to remove error message below a field
function removeErrorMessage(input) {
    const errorMsg = input.parentElement.querySelector('.error-message');
    if (errorMsg) {
        errorMsg.remove();
    }
}

// Helper function to remove global error message if all fields are valid
function checkAndRemoveGlobalError() {
    const allInputs = document.querySelectorAll('#reservationForm input, #reservationForm select, #reservationForm textarea');
    let allValid = true;
    
    allInputs.forEach(function(input) {
        // Skip if field is empty (we only care about filled fields)
        if (input.value.trim() === '') {
            return;
        }
        
        // Check if any field still has the 'error' class
        if (input.classList.contains('error')) {
            allValid = false;
        }
    });
    
    if (allValid) {
        const globalError = document.querySelector('#reservationForm .form-error-message');
        if (globalError) {
            globalError.remove();
        }
    }
}
// ==========================================================
// ABOUT US IMAGE SLIDER - WITH TOUCH SUPPORT
// ==========================================================

function initAboutSlider() {
    const slides = document.querySelectorAll('.slider-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let slideInterval;
    let startX = 0;
    let endX = 0;
    let isDragging = false;

    // Show a specific slide
    function showSlide(index) {
        slides.forEach(function(slide) {
            slide.classList.remove('active');
        });
        dots.forEach(function(dot) {
            dot.classList.remove('active');
        });
        slides[index].classList.add('active');
        dots[index].classList.add('active');
        currentSlide = index;
    }

    // Next slide
    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= slides.length) {
            next = 0;
        }
        showSlide(next);
    }

    // Previous slide
    function prevSlide() {
        let prev = currentSlide - 1;
        if (prev < 0) {
            prev = slides.length - 1;
        }
        showSlide(prev);
    }

    // Dot click handler
    dots.forEach(function(dot) {
        dot.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            showSlide(slideIndex);
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, 4000);
        });
    });

    // ----- TOUCH/SWIPE SUPPORT (FOR PHONES) -----
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        // Touch start
        sliderContainer.addEventListener('touchstart', function(event) {
            startX = event.touches[0].clientX;
            isDragging = true;
            clearInterval(slideInterval);
        }, { passive: true });

        // Touch move
        sliderContainer.addEventListener('touchmove', function(event) {
            if (!isDragging) return;
            endX = event.touches[0].clientX;
        }, { passive: true });

        // Touch end - determine swipe direction
        sliderContainer.addEventListener('touchend', function(event) {
            if (!isDragging) return;
            isDragging = false;
            
            const difference = startX - endX;
            const threshold = 50; // Minimum swipe distance
            
            if (Math.abs(difference) > threshold) {
                if (difference > 0) {
                    nextSlide(); // Swipe left
                } else {
                    prevSlide(); // Swipe right
                }
            }
            
            slideInterval = setInterval(nextSlide, 4000);
        }, { passive: true });

        // Mouse drag support (for PC touchpads)
        sliderContainer.addEventListener('mousedown', function(event) {
            startX = event.clientX;
            isDragging = true;
            clearInterval(slideInterval);
        });

        sliderContainer.addEventListener('mousemove', function(event) {
            if (!isDragging) return;
            endX = event.clientX;
        });

        sliderContainer.addEventListener('mouseup', function(event) {
            if (!isDragging) return;
            isDragging = false;
            
            const difference = startX - endX;
            const threshold = 50;
            
            if (Math.abs(difference) > threshold) {
                if (difference > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
            
            slideInterval = setInterval(nextSlide, 4000);
        });

        sliderContainer.addEventListener('mouseleave', function() {
            if (isDragging) {
                isDragging = false;
                slideInterval = setInterval(nextSlide, 4000);
            }
        });

        // Hover pause
        sliderContainer.addEventListener('mouseenter', function() {
            clearInterval(slideInterval);
        });

        sliderContainer.addEventListener('mouseleave', function() {
            slideInterval = setInterval(nextSlide, 4000);
        });
    }

    // Start auto-slide
    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 4000);
    }

    // Initialize
    if (slides.length > 0) {
        showSlide(0);
        startAutoSlide();
    }
}

// Call the function
initAboutSlider();

console.log('%c🍽️ OSWAGO RESTAURANT', 'font-size: 24px; font-weight: bold; color: #1D4ED8;');
console.log('%cEmailJS Enabled - 200 Free Emails/Month 📧', 'font-size: 14px; color: #10B981;');