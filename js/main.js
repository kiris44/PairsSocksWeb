document.addEventListener('DOMContentLoaded', function() {
    // Custom Cursor
    const cursor = document.querySelector('.cursor');
    const links = document.querySelectorAll('a, button, .mood-option, .collection-card');
    
    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add hover effect to interactive elements
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursor.classList.add('hovered');
            link.style.cursor = 'none';
        });
        
        link.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
        });
    });
    
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile menu when clicking on a nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Prevent default anchor link behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
        });
    });
    
    // Mood Quiz Interaction
    const moodOptions = document.querySelectorAll('.mood-option');
    
    moodOptions.forEach(option => {
        option.addEventListener('click', function() {
            const mood = this.getAttribute('data-mood');
            // Remove active class from all options
            moodOptions.forEach(opt => opt.classList.remove('active'));
            // Add active class to clicked option
            this.classList.add('active');
            
            // Here you would typically filter products based on mood
            console.log(`Selected mood: ${mood}`);
            // You can add AJAX call or filter logic here
        });
    });
    
    // Animate elements on scroll
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.fade-in-up');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Set initial styles for fade-in elements
    document.querySelectorAll('.fade-in-up').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    });
    
    // Run once on load
    animateOnScroll();
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Here you would typically send the email to your server
            console.log('Subscribed email:', email);
            
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.textContent = 'Thanks for subscribing!';
            successMessage.style.color = '#4CAF50';
            successMessage.style.marginTop = '1rem';
            successMessage.style.fontWeight = '500';
            
            // Remove any existing messages
            const existingMessage = this.querySelector('.success-message');
            if (existingMessage) {
                existingMessage.remove();
            }
            
            this.appendChild(successMessage);
            this.reset();
            
            // Remove message after 3 seconds
            setTimeout(() => {
                successMessage.style.opacity = '0';
                setTimeout(() => {
                    successMessage.remove();
                }, 300);
            }, 3000);
        });
    }
    
    // Initialize trendy topics slider
    initTrendySlider();
    
    // Add a simple loading animation
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
});

// Function to add to cart (placeholder)
function addToCart(productId, quantity = 1) {
    console.log(`Added ${quantity} of product ${productId} to cart`);
    // Here you would typically update the cart in your state management system
    updateCartCounter();
}

// Function to update cart counter (placeholder)
function updateCartCounter() {
    const cartCounter = document.querySelector('.cart-counter');
    if (cartCounter) {
        // This is just a placeholder - in a real app, you'd get this from your cart state
        const currentCount = parseInt(cartCounter.textContent) || 0;
        cartCounter.textContent = currentCount + 1;
        cartCounter.classList.add('bounce');
        
        // Remove animation class after animation completes
        setTimeout(() => {
            cartCounter.classList.remove('bounce');
        }, 1000);
    }
}

// Add animation to collection cards on hover
const collectionCards = document.querySelectorAll('.collection-card');
collectionCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const angleX = (y - centerY) / 20;
        const angleY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${angleX}deg) rotateY(${angleY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// Trendy Topics Slider
function initTrendySlider() {
    const slides = document.querySelectorAll('.trendy-slide');
    const dots = document.querySelectorAll('.trendy-dots .dot');
    const prevBtn = document.querySelector('.trendy-prev');
    const nextBtn = document.querySelector('.trendy-next');
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 3000; // Changed to 3 seconds per slide

    // Show current slide with smooth transitions
    function showSlide(index) {
        // Update active states
        slides.forEach((slide, i) => {
            if (i === index) {
                slide.style.opacity = '1';
                slide.classList.add('active');
            } else {
                slide.style.opacity = '0';
                slide.classList.remove('active');
            }
        });
        
        // Update dots
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    // Next slide with smooth infinite loop
    function nextSlide() {
        // Add transition class for smooth animation
        slides[currentSlide].classList.add('sliding-out');
        
        setTimeout(() => {
            // Move current slide to the end
            const current = slides[currentSlide];
            const container = current.parentNode;
            container.appendChild(current);
            
            // Update current slide index
            currentSlide = (currentSlide + 1) % slides.length;
            
            // Remove transition classes
            current.classList.remove('sliding-out');
            
            // Show the new current slide
            showSlide(currentSlide);
        }, 300); // Match this with CSS transition duration
    }

    // Previous slide
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    // Start auto sliding
    function startSlideShow() {
        // Clear any existing interval
        if (slideInterval) clearInterval(slideInterval);
        // Start new interval
        slideInterval = setInterval(() => {
            nextSlide();
        }, slideDuration);
    }

    // Pause auto sliding
    function pauseSlideShow() {
        clearInterval(slideInterval);
    }

    // Event listeners
    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            pauseSlideShow();
            startSlideShow();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            pauseSlideShow();
            startSlideShow();
        });
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            pauseSlideShow();
            startSlideShow();
        });
    });

    // Pause on hover
    const slider = document.querySelector('.trendy-slider');
    if (slider) {
        slider.addEventListener('mouseenter', pauseSlideShow);
        slider.addEventListener('mouseleave', startSlideShow);
    }

    // Touch events for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    slider.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
        pauseSlideShow();
    }, false);

    slider.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
        startSlideShow();
    }, false);

    function handleSwipe() {
        const swipeThreshold = 50; // Minimum distance to trigger slide change
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left
            } else {
                prevSlide(); // Swipe right
            }
        }
    }

    // Start the slider
    showSlide(0);
    startSlideShow();
}

// Hero section - parallax effect removed

// Add animation to mood options
const moodOptions = document.querySelectorAll('.mood-option');
moodOptions.forEach((option, index) => {
    // Add staggered delay to each option
    option.style.animationDelay = `${index * 0.1}s`;
    
    // Add hover animation
    option.addEventListener('mouseenter', () => {
        option.style.transform = 'translateY(-10px) scale(1.05)';
    });
    
    option.addEventListener('mouseleave', () => {
        option.style.transform = 'translateY(0) scale(1)';
    });
});
