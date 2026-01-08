// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for any anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // FAQ Accordion functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
                faqItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // Form validation and WhatsApp deep-link
    const orderForm = document.getElementById('orderForm');
    
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const grade = document.getElementById('grade').value;
            const messageField = document.getElementById('message').value.trim();
            
            // Get checked materials
            const materialCheckboxes = document.querySelectorAll('input[name="materials"]:checked');
            const materials = Array.from(materialCheckboxes).map(cb => cb.value);
            
            // Validation
            let isValid = true;
            const errors = [];
            
            if (!name) {
                isValid = false;
                errors.push('Name is required');
                document.getElementById('name').style.borderColor = '#dc3545';
            } else {
                document.getElementById('name').style.borderColor = '';
            }
            
            if (!phone) {
                isValid = false;
                errors.push('Phone number is required');
                document.getElementById('phone').style.borderColor = '#dc3545';
            } else {
                document.getElementById('phone').style.borderColor = '';
            }
            
            if (!grade) {
                isValid = false;
                errors.push('Please select a grade/level');
                document.getElementById('grade').style.borderColor = '#dc3545';
            } else {
                document.getElementById('grade').style.borderColor = '';
            }
            
            if (materials.length === 0) {
                isValid = false;
                errors.push('Please select at least one material');
                const checkboxGroup = document.querySelector('.checkbox-group');
                if (checkboxGroup) {
                    checkboxGroup.style.border = '2px solid #dc3545';
                    checkboxGroup.style.borderRadius = '8px';
                    checkboxGroup.style.padding = '8px';
                }
            } else {
                const checkboxGroup = document.querySelector('.checkbox-group');
                if (checkboxGroup) {
                    checkboxGroup.style.border = '';
                    checkboxGroup.style.padding = '';
                }
            }
            
            if (!isValid) {
                // Show error message (you could add a more sophisticated error display)
                alert('Please fill in all required fields:\n' + errors.join('\n'));
                return;
            }
            
            // Build WhatsApp message
            let whatsappMessage = `Hi, I need Term 1 2026 Rationalized Schemes / Lesson Plans. Please share pricing and how to get them.\n\n`;
            whatsappMessage += `Name: ${name}\n`;
            whatsappMessage += `Phone: ${phone}\n`;
            whatsappMessage += `Grade/Level: ${grade}\n`;
            whatsappMessage += `Materials Needed:\n`;
            materials.forEach(material => {
                whatsappMessage += `- ${material}\n`;
            });
            if (messageField) {
                whatsappMessage += `\nAdditional Message: ${messageField}`;
            }
            
            // Encode message for URL
            const encodedMessage = encodeURIComponent(whatsappMessage);
            
            // Build WhatsApp URL
            const whatsappUrl = `https://wa.me/254707342357?text=${encodedMessage}`;
            
            // Open WhatsApp in new tab
            window.open(whatsappUrl, '_blank');
            
            // Optional: Reset form after submission
            // orderForm.reset();
        });
        
        // Remove error styling on input
        const formInputs = orderForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('input', function() {
                this.style.borderColor = '';
            });
        });
        
        // Remove error styling on checkbox change
        const checkboxes = orderForm.querySelectorAll('input[type="checkbox"]');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const checkboxGroup = document.querySelector('.checkbox-group');
                if (checkboxGroup && document.querySelectorAll('input[name="materials"]:checked').length > 0) {
                    checkboxGroup.style.border = '';
                    checkboxGroup.style.padding = '';
                }
            });
        });
    }

    // Show/hide sticky mobile CTA based on scroll position
    const stickyMobileCTA = document.querySelector('.sticky-mobile-cta');
    let lastScrollTop = 0;
    
    function handleScroll() {
        if (window.innerWidth <= 1023) {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Show sticky CTA when scrolling down, hide when at top
            if (scrollTop > 100) {
                stickyMobileCTA.classList.add('active');
            } else {
                stickyMobileCTA.classList.remove('active');
            }
            
            // Hide when scrolling up significantly (optional behavior)
            // Uncomment if you want it to hide when scrolling up
            /*
            if (scrollTop < lastScrollTop && scrollTop > 200) {
                stickyMobileCTA.classList.remove('active');
            }
            */
            
            lastScrollTop = scrollTop;
        }
    }
    
    // Throttle scroll event for performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                handleScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Initial check
    handleScroll();
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 1023) {
            stickyMobileCTA.classList.remove('active');
        } else {
            handleScroll();
        }
    });
    
    // Add smooth fade-in animation on scroll for sections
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
    
    // Observe sections for fade-in effect
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

