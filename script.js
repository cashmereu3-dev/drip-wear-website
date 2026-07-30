document.addEventListener('DOMContentLoaded', () => {

    // --- Luxury Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // --- Subtle Mouse Parallax ---
    const parallaxElements = document.querySelectorAll('.parallax-element');
    const parallaxWrappers = document.querySelectorAll('.parallax-wrapper');

    document.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 90;
        const y = (window.innerHeight - e.pageY * 2) / 90;

        parallaxElements.forEach(el => {
            el.style.transform = `translate(${x}px, ${y}px)`;
        });
    });

    parallaxWrappers.forEach(wrapper => {
        const img = wrapper.querySelector('.parallax-img');
        if (img) {
            wrapper.addEventListener('mousemove', (e) => {
                const rect = wrapper.getBoundingClientRect();
                const x = e.clientX - rect.left; // x position within the element
                const y = e.clientY - rect.top;  // y position within the element
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const moveX = ((x - centerX) / centerX) * 10; // Max movement 10px
                const moveY = ((y - centerY) / centerY) * 10;

                img.style.transform = `scale(1.08) translate(${moveX}px, ${moveY}px)`;
            });

            wrapper.addEventListener('mouseleave', () => {
                img.style.transform = `scale(1) translate(0px, 0px)`;
            });
        }
    });

    // --- "THE FIT" Premium Configurator Logic ---
    const activeApparelImg = document.getElementById('active-apparel-img');
    const activeShoeImg = document.getElementById('active-shoe-img');

    const apparelOptions = document.querySelectorAll('.apparel-option');
    const shoeOptions = document.querySelectorAll('.shoe-option');

    function setupOptions(optionsList, activeImgElement) {
        optionsList.forEach(option => {
            option.addEventListener('click', function() {
                // Remove active class from all siblings
                optionsList.forEach(opt => opt.classList.remove('active'));
                this.classList.add('active');

                // Premium morphing transition (fade out, swap, fade in)
                activeImgElement.style.opacity = 0;
                activeImgElement.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    activeImgElement.src = this.getAttribute('data-img');
                    
                    // Wait for image to load before fading back in
                    activeImgElement.onload = () => {
                        activeImgElement.style.opacity = 1;
                        activeImgElement.style.transform = 'scale(1)';
                    };
                }, 400); // Wait for fade out to complete based on CSS transition
            });
        });
    }

    setupOptions(apparelOptions, activeApparelImg);
    setupOptions(shoeOptions, activeShoeImg);


    // --- Chatbot Logic ---
    const toggleBtn = document.getElementById('toggle-chat');
    const chatBody = document.querySelector('.chat-body');
    const chatMessages = document.getElementById('chat-messages');
    const chatOptBtns = document.querySelectorAll('.chat-opt-btn');

    // Toggle Chat
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            chatBody.classList.toggle('collapsed');
            if (chatBody.classList.contains('collapsed')) {
                toggleBtn.textContent = '+';
            } else {
                toggleBtn.textContent = '_';
            }
        });
    }

    // Preset Responses Data
    const responses = {
        'shipping': 'Standard global shipping takes 3-5 business days. Expedited options available at checkout.',
        'custom': 'Bespoke custom orders are hand-crafted in our atelier and require 2-3 weeks for completion.',
        'sizing': 'Our garments feature a modern, oversized boxy fit. We recommend staying true to size for the intended silhouette.'
    };

    // Handle Option Click
    chatOptBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const queryType = this.getAttribute('data-query');
            const userText = this.textContent;
            
            addMessage(userText, 'user-message');
            
            // Simulate typing delay for realism
            setTimeout(() => {
                const botResponse = responses[queryType] || 'Please contact our concierge for further assistance.';
                addMessage(botResponse, 'bot-message');
            }, 800);
        });
    });

    function addMessage(text, className) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${className}`;
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        
        // Scroll to bottom smoothly
        chatMessages.scrollTo({
            top: chatMessages.scrollHeight,
            behavior: 'smooth'
        });
    }

    // --- Background Music Logic ---
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    let musicStarted = false;

    function playMusic() {
        if (!musicStarted && bgMusic) {
            bgMusic.play().then(() => {
                musicStarted = true;
                if (musicBtn) musicBtn.textContent = 'PAUSE MUSIC';
                window.removeEventListener('scroll', playMusic);
                window.removeEventListener('click', playMusic);
            }).catch((err) => {
                // Autoplay prevented
                console.log("Audio play failed, waiting for user interaction:", err);
            });
        }
    }

    if (musicBtn) {
        musicBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent the window click listener from firing immediately
            if (!musicStarted || bgMusic.paused) {
                bgMusic.play();
                musicBtn.textContent = 'PAUSE MUSIC';
                musicStarted = true;
            } else {
                bgMusic.pause();
                musicBtn.textContent = 'PLAY MUSIC';
            }
        });
    }

    window.addEventListener('scroll', playMusic, { once: false });
    window.addEventListener('click', playMusic, { once: false });
});
