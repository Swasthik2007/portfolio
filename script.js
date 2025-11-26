/* ========================================
   PORTFOLIO JAVASCRIPT - SWASTHIK
   Computer Science & Design Student
   This file handles all interactivity
   ======================================== */

// Wait for the entire page to load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    
    // Display a welcome message in the console
    console.log('🎉 Welcome to Swasthik\'s Portfolio!');
    console.log('💻 Computer Science & Design Student');
    console.log('✨ Portfolio loaded successfully!');
    
    /* ========================================
       DARK MODE / LIGHT MODE TOGGLE FEATURE
       Allows users to switch between themes
       ======================================== */
    
    // Get the theme toggle button element from the DOM
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('i');
    
    // Check if user has previously saved a theme preference
    // localStorage stores data in the browser even after closing
    const savedTheme = localStorage.getItem('swasthik-portfolio-theme');
    
    // Apply saved theme on page load (if exists)
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    }
    
    // Add click event listener to the theme toggle button
    themeToggle.addEventListener('click', function() {
        // Toggle the dark-mode class on the body element
        body.classList.toggle('dark-mode');
        
        // Check if dark mode is currently active
        const isDarkMode = body.classList.contains('dark-mode');
        
        // Update the icon based on the current theme
        if (isDarkMode) {
            // Switch to sun icon (indicates you can switch to light mode)
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            // Save preference to browser storage
            localStorage.setItem('swasthik-portfolio-theme', 'dark');
            console.log('🌙 Dark mode activated');
        } else {
            // Switch to moon icon (indicates you can switch to dark mode)
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('swasthik-portfolio-theme', 'light');
            console.log('☀️ Light mode activated');
        }
        
        // Show a brief notification to the user
        showThemeNotification(isDarkMode ? 'Dark' : 'Light');
    });
    
    /* ========================================
       PROJECT LINKS INTERACTIVITY
       Shows alerts when project buttons are clicked
       ======================================== */
    
    // Select all project link buttons on the page
    const projectLinks = document.querySelectorAll('.project-link');
    
    // Add click event listener to each project button
    projectLinks.forEach(function(button) {
        button.addEventListener('click', function(e) {
            // Prevent any default button behavior
            e.preventDefault();
            
            // Get the project name from the button's data attribute
            const projectName = this.getAttribute('data-project');
            
            // Show an alert with project information
            alert(`🚀 ${projectName}\n\n✨ Thank you for your interest!\n\n📝 This is a demo portfolio. In a real-world scenario, this button would:\n• Navigate to the live project\n• Open the GitHub repository\n• Display a detailed project page\n\n💡 Replace this alert with actual project links!`);
            
            // Log the click event to console for debugging
            console.log(`📂 Project clicked: ${projectName}`);
            
            // EXAMPLE: To navigate to actual project links, uncomment below:
            // window.open('https://github.com/swasthik/project-name', '_blank');
        });
    });
    
    /* ========================================
       SMOOTH SCROLLING FOR INTERNAL LINKS
       Creates smooth animation when clicking anchor links
       ======================================== */
    
    // Select all links that start with '#' (internal page links)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the target section to scroll to
            const target = document.querySelector(this.getAttribute('href'));
            
            // If target exists, scroll smoothly to it
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    /* ========================================
       SCROLL ANIMATION EFFECT
       Fades in sections as user scrolls down the page
       ======================================== */
    
    // Options for the Intersection Observer
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -100px 0px' // Start animation before element fully enters viewport
    };
    
    // Create an Intersection Observer to watch for elements entering viewport
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            // If element is in viewport, fade it in
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply fade-in animation to all major sections
    document.querySelectorAll('section').forEach(section => {
        // Set initial state (invisible and slightly moved down)
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        // Start observing each section
        observer.observe(section);
    });
    
    /* ========================================
       DYNAMIC GREETING BASED ON TIME
       Shows different greeting based on time of day
       ======================================== */
    
    function updateGreeting() {
        const heroHeading = document.querySelector('.hero-text h2');
        const currentHour = new Date().getHours();
        let greeting = 'Hello';
        
        // Determine appropriate greeting based on time
        if (currentHour < 12) {
            greeting = 'Good Morning';
        } else if (currentHour < 18) {
            greeting = 'Good Afternoon';
        } else {
            greeting = 'Good Evening';
        }
        
        // Update the heading with personalized greeting
        if (heroHeading) {
            heroHeading.textContent = `${greeting}, I'm Swasthik! 👋`;
        }
    }
    
    // Call the greeting function when page loads
    updateGreeting();
    
    /* ========================================
       SCROLL TO TOP BUTTON (OPTIONAL ENHANCEMENT)
       Uncomment below to add a "scroll to top" feature
       ======================================== */
    
    /*
    // Create scroll to top button
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: var(--gradient);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        z-index: 999;
        box-shadow: var(--shadow-lg);
        transition: all 0.3s ease;
    `;
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.style.display = 'block';
        } else {
            scrollTopBtn.style.display = 'none';
        }
    });
    
    // Scroll to top when clicked
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    */
    
    /* ========================================
       HELPER FUNCTIONS
       ======================================== */
    
    /**
     * Shows a temporary notification when theme changes
     * @param {string} theme - The name of the activated theme
     */
    function showThemeNotification(theme) {
        // Create notification element
        const notification = document.createElement('div');
        notification.textContent = `${theme} mode activated ✨`;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            background: var(--primary-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            font-weight: 600;
            animation: slideIn 0.3s ease;
        `;
        
        // Add notification to the page
        document.body.appendChild(notification);
        
        // Remove notification after 2.5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 2500);
    }
    
    /* ========================================
       CONTACT LINK TRACKING (OPTIONAL)
       Logs when users click contact links
       ======================================== */
    
    // Track contact link clicks
    document.querySelectorAll('.contact-card').forEach(card => {
        card.addEventListener('click', function(e) {
            const contactType = this.querySelector('h3').textContent;
            console.log(`📧 Contact link clicked: ${contactType}`);
        });
    });
    
    /* ========================================
       SKILL CARD CLICK INTERACTION (OPTIONAL)
       Shows more info when skill cards are clicked
       ======================================== */
    
    document.querySelectorAll('.skill-card').forEach(card => {
        card.addEventListener('click', function() {
            const skillName = this.querySelector('h3').textContent;
            console.log(`🎯 Skill card clicked: ${skillName}`);
            
            // Optional: Show more details about the skill
            // You can expand this to show a modal with more information
        });
    });
    
    // Final confirmation that all scripts loaded successfully
    console.log('✅ All interactive features initialized successfully!');
    console.log('💡 Tip: Press F12 to see console logs and debug information');
});

/* ========================================
   CSS ANIMATIONS TO ADD TO style.css
   ======================================== */

/*
Add these animations to your CSS file for the notification:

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
*/