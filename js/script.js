// ===================================
// ActiveFlex E-commerce JavaScript
// ===================================

// Array of your local images
const localImages = [
    'images/hero-bg.jpg',
    'images/ontrack-jacket-main.jpg',
    'images/shorts-category.jpg',
    'images/stringers-category.jpg',
    'images/tshirts-category.jpg'
];

// Function to get random image
function getRandomImage() {
    return localImages[Math.floor(Math.random() * localImages.length)];
}

// Replace all placeholder images with random local images
document.addEventListener('DOMContentLoaded', function() {
    // Replace all img tags with placeholder URLs
    const allImages = document.querySelectorAll('img[src*="placehold.co"]');
    allImages.forEach(img => {
        const randomImage = getRandomImage();
        img.src = randomImage;
        img.onerror = function() {
            this.src = localImages[0]; // Fallback to first image if error
        };
    });
    
    // Replace background images in CSS (excluding hero section)
    const standoutBanner = document.querySelector('.standout-banner');
    
    if (standoutBanner) {
        standoutBanner.style.backgroundImage = `url('${getRandomImage()}')`;
    }

    // ===================================
    // Mobile Menu Toggle
    // ===================================
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            mainNav.classList.toggle('active');
            const icon = this.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // ===================================
    // Featured Product Image Gallery
    // ===================================
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainProductImg = document.getElementById('main-product-img');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', function() {
            // Remove active class from all thumbnails
            thumbnails.forEach(t => t.classList.remove('active'));

            // Add active class to clicked thumbnail
            this.classList.add('active');

            // Update main image
            const fullImageUrl = this.getAttribute('data-full');
            mainProductImg.src = fullImageUrl;
            mainProductImg.alt = this.alt;
        });
    });

    // ===================================
    // Size Selector
    // ===================================
    const sizeButtons = document.querySelectorAll('.size-btn');

    sizeButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all size buttons
            sizeButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // ===================================
    // Quantity Selector
    // ===================================
    const minusBtn = document.querySelector('.qty-btn.minus');
    const plusBtn = document.querySelector('.qty-btn.plus');
    const qtyInput = document.querySelector('.qty-input');

    if (minusBtn && plusBtn && qtyInput) {
        minusBtn.addEventListener('click', function() {
            let currentValue = parseInt(qtyInput.value);
            if (currentValue > 1) {
                qtyInput.value = currentValue - 1;
            }
        });

        plusBtn.addEventListener('click', function() {
            let currentValue = parseInt(qtyInput.value);
            qtyInput.value = currentValue + 1;
        });

        // Prevent negative or zero values
        qtyInput.addEventListener('change', function() {
            if (this.value < 1 || isNaN(this.value)) {
                this.value = 1;
            }
        });
    }

    // ===================================
    // Add to Cart Functionality
    // ===================================
    const addToCartBtn = document.querySelector('.add-to-cart-btn');
    const cartCountElement = document.querySelector('.cart-count');
    let cartCount = 0;

    if (addToCartBtn && cartCountElement) {
        addToCartBtn.addEventListener('click', function() {
            const selectedSize = document.querySelector('.size-btn.active');

            if (!selectedSize) {
                alert('Please select a size!');
                return;
            }

            const quantity = parseInt(qtyInput.value);
            cartCount += quantity;
            cartCountElement.textContent = cartCount;

            // Add animation
            cartCountElement.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartCountElement.style.transform = 'scale(1)';
            }, 300);

            // Success message
            showNotification('Item added to cart successfully!');
        });
    }

    // ===================================
    // Buy Now Functionality
    // ===================================
    const buyNowBtn = document.querySelector('.buy-now-btn');

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function() {
            const selectedSize = document.querySelector('.size-btn.active');

            if (!selectedSize) {
                alert('Please select a size!');
                return;
            }

            showNotification('Redirecting to checkout...');
            // In a real application, this would redirect to checkout page
        });
    }

    // ===================================
    // Testimonial Carousel
    // ===================================
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    let testimonialInterval;

    function showTestimonial(index) {
        // Hide all testimonials
        testimonialCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Show selected testimonial
        if (testimonialCards[index]) {
            testimonialCards[index].classList.add('active');
            dots[index].classList.add('active');
        }
    }

    function nextTestimonial() {
        currentSlide = (currentSlide + 1) % testimonialCards.length;
        showTestimonial(currentSlide);
    }

    function startTestimonialCarousel() {
        testimonialInterval = setInterval(nextTestimonial, 5000); // Change every 5 seconds
    }

    function stopTestimonialCarousel() {
        clearInterval(testimonialInterval);
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            stopTestimonialCarousel();
            currentSlide = index;
            showTestimonial(currentSlide);
            startTestimonialCarousel();
        });
    });

    // Start the carousel
    if (testimonialCards.length > 0) {
        startTestimonialCarousel();
    }

    // ===================================
    // Product Card Interactions
    // ===================================
    const productCards = document.querySelectorAll('.product-card');

    productCards.forEach(card => {
        card.addEventListener('click', function() {
            // In a real application, this would navigate to product detail page
            const productName = this.querySelector('.product-name');
            if (productName) {
                showNotification(`Viewing ${productName.textContent}`);
            }
        });
    });

    // ===================================
    // Category Card Interactions
    // ===================================
    const categoryCards = document.querySelectorAll('.category-card');

    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h3');
            if (categoryName) {
                showNotification(`Browsing ${categoryName.textContent}`);
            }
        });
    });

    // ===================================
    // Smooth Scrolling for Navigation
    // ===================================
    const navLinks = document.querySelectorAll('.main-nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // Only handle hash links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);

                if (targetElement) {
                    const headerHeight = document.querySelector('.main-header').offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu if open
                    if (mainNav.classList.contains('active')) {
                        mainNav.classList.remove('active');
                        mobileMenuToggle.querySelector('i').classList.add('fa-bars');
                        mobileMenuToggle.querySelector('i').classList.remove('fa-times');
                    }
                }
            }
        });
    });

    // ===================================
    // Search Functionality
    // ===================================
    const searchBtn = document.querySelector('.search-btn');

    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = prompt('What are you looking for?');
            if (searchTerm) {
                showNotification(`Searching for "${searchTerm}"...`);
                // In a real application, this would perform an actual search
            }
        });
    }

    // ===================================
    // User Profile Button
    // ===================================
    const userBtn = document.querySelector('.user-btn');

    if (userBtn) {
        userBtn.addEventListener('click', function() {
            showNotification('Login/Register functionality coming soon!');
        });
    }

    // ===================================
    // Cart Button
    // ===================================
    const cartBtn = document.querySelector('.cart-btn');

    if (cartBtn) {
        cartBtn.addEventListener('click', function() {
            if (cartCount > 0) {
                showNotification(`You have ${cartCount} item(s) in your cart`);
            } else {
                showNotification('Your cart is empty');
            }
        });
    }

    // ===================================
    // Hustler Club Button
    // ===================================
    const hustlerClubBtn = document.querySelector('.hustler-club-btn');

    if (hustlerClubBtn) {
        hustlerClubBtn.addEventListener('click', function() {
            showNotification('Join our exclusive Hustler Club for premium benefits!');
        });
    }

    // ===================================
    // Notification System
    // ===================================
    function showNotification(message) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background-color: #000;
            color: #fff;
            padding: 16px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            z-index: 10000;
            font-size: 14px;
            font-weight: 600;
            animation: slideIn 0.3s ease-out;
        `;

        // Add animation keyframes
        if (!document.querySelector('#notification-styles')) {
            const style = document.createElement('style');
            style.id = 'notification-styles';
            style.textContent = `
                @keyframes slideIn {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                @keyframes slideOut {
                    from {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    to {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // ===================================
    // Scroll to Top on Page Load
    // ===================================
    window.scrollTo(0, 0);

    // ===================================
    // Lazy Loading Images (Performance Optimization)
    // ===================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });

        // Observe all images with data-src attribute
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ===================================
    // Console Welcome Message
    // ===================================
    console.log('%c🔥 Welcome to ActiveFlex! 🔥', 'font-size: 20px; font-weight: bold; color: #ff0000;');
    console.log('%cDominate Your Workout. Made for the Bold.', 'font-size: 14px; color: #000;');

});
