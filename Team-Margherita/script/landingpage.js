

        function createBubbles() {
            const bubblesContainer = document.getElementById('bubbles');
            const bubbleCount = 30; // Increased number of bubbles
            
            for (let i = 0; i < bubbleCount; i++) {
                const bubble = document.createElement('div');
                bubble.className = 'bubble';
                
                // Random size between 10px and 50px
                const size = Math.random() * 40 + 10;
                bubble.style.width = `${size}px`;
                bubble.style.height = `${size}px`;
                
                // Random position across the width
                bubble.style.left = `${Math.random() * 100}%`;
                
                // Random animation duration between 5s and 15s
                const duration = Math.random() * 10 + 5;
                bubble.style.animation = `bubbleUp ${duration}s linear infinite`;
                
                // Random delay to stagger animations
                bubble.style.animationDelay = `${Math.random() * 5}s`;
                
                // Random opacity for more natural look
                bubble.style.opacity = Math.random() * 0.5 + 0.1;
                
                // Random blur for depth effect
                bubble.style.filter = `blur(${Math.random() * 3}px)`;
                
                bubblesContainer.appendChild(bubble);
            }
        }
        
        // Cloud Creation
        function createClouds() {
            const cloudsContainer = document.getElementById('clouds');
            const cloudCount = 7; // Increased number of clouds
            
            for (let i = 0; i < cloudCount; i++) {
                const cloud = document.createElement('div');
                cloud.className = 'cloud';
                
                // Random size
                const width = Math.random() * 200 + 100;
                const height = width * (Math.random() * 0.5 + 0.5);
                cloud.style.width = `${width}px`;
                cloud.style.height = `${height}px`;
                
                // Random position
                cloud.style.left = `${Math.random() * 80}%`;
                cloud.style.top = `${Math.random() * 70 + 10}%`;
                
                // Random animation
                const duration = Math.random() * 20 + 10;
                cloud.style.animation = `cloudFloat ${duration}s ease-in-out infinite`;
                
                // Random delay
                cloud.style.animationDelay = `${Math.random() * 10}s`;
                
                cloudsContainer.appendChild(cloud);
            }
            
            // Fade in clouds after a delay
            setTimeout(() => {
                document.getElementById('clouds').style.opacity = '1';
            }, 2000);
        }
        
        // Droplet Effect
        function createDropletEffect() {
            const dropletContainer = document.getElementById('dropletContainer');
            const droplet = dropletContainer.querySelector('.droplet');
            const ripple = dropletContainer.querySelector('.ripple');
            
            setInterval(() => {
                // Reset droplet animation
                droplet.style.animation = 'none';
                void droplet.offsetWidth;
                droplet.style.animation = 'dropletFall 2s ease-in infinite';
                
                // Trigger ripple effect after a delay
                setTimeout(() => {
                    ripple.style.animation = 'none';
                    void ripple.offsetWidth;
                    ripple.style.animation = 'rippleEffect 1.5s ease-out forwards';
                }, 1000);
            }, 2000);
        }
        
        // Form Submission
        function handleFormSubmit(event) {
            event.preventDefault();
            
            const form = event.target;
            const email = document.getElementById('email').value;
            const successMessage = document.getElementById('successMessage');
            
            // Simple validation
            if (!email.includes('@')) {
                alert('Please enter a valid email address');
                return;
            }
            
            // Show success message
            setTimeout(() => {
                form.style.display = 'none';
                successMessage.style.display = 'block';
                
                // Reset form after 5 seconds
                setTimeout(() => {
                    form.style.display = 'flex';
                    successMessage.style.display = 'none';
                    form.reset();
                }, 5000);
            }, 1000);
        }
        
        // Scroll Header Effect
        function handleScroll() {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
        
        // Intersection Observer for Section Animations
        function setupIntersectionObserver() {
            const sections = document.querySelectorAll('.content-section');
            
            const appearOptions = {
                threshold: 0.1,
                rootMargin: "0px 0px -100px 0px"
            };
            
            const appearOnScroll = new IntersectionObserver(function(entries, observer) {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                });
            }, appearOptions);
            
            sections.forEach(section => {
                appearOnScroll.observe(section);
            });
        }
        
        // Smooth Scrolling for Navigation
        function setupSmoothScrolling() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - 80,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        }
        
        // Initialize Everything
        document.addEventListener('DOMContentLoaded', function() {
            createBubbles();
            createClouds();
            createDropletEffect();
            
            document.getElementById('contactForm').addEventListener('submit', handleFormSubmit);
            window.addEventListener('scroll', handleScroll);
            
            setupIntersectionObserver();
            setupSmoothScrolling();
        });
