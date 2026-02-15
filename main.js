// Fade-in animation on scroll basic implementation
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';

                // Trigger counter if it's the stats section
                if (entry.target.id === 'stats-section') {
                    animateCounters();
                }
            }
        });
    }, observerOptions);

    // Initial state for observed elements
    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });

    // Special observation for stats
    const statsSection = document.getElementById('stats-section');
    let counterAnimated = false;

    if (statsSection) observer.observe(statsSection);

    function animateCounters() {
        if (counterAnimated) return;
        counterAnimated = true;

        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }

    // Product Filtering Logic
    const checkboxes = document.querySelectorAll('.filter-group input');
    const products = document.querySelectorAll('.product-card');

    checkboxes.forEach(box => {
        box.addEventListener('change', () => {
            const activeOccasions = Array.from(document.querySelectorAll('input[name="occasion"]:checked')).map(cb => cb.value);
            const activeTypes = Array.from(document.querySelectorAll('input[name="type"]:checked')).map(cb => cb.value);

            products.forEach(product => {
                const productOccasion = product.getAttribute('data-occasion');
                const productType = product.getAttribute('data-type');

                const occasionMatch = activeOccasions.length === 0 || activeOccasions.includes(productOccasion);
                const typeMatch = activeTypes.length === 0 || activeTypes.includes(productType);

                if (occasionMatch && typeMatch) {
                    product.style.display = 'block';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    });

    // Header and Floating Navbar Visibility Logic
    let lastScrollY = window.scrollY;
    const floatingNav = document.getElementById('floating-nav');
    const header = document.querySelector('header');

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        const direction = currentScrollY - lastScrollY;

        if (currentScrollY < 50) {
            if (floatingNav) floatingNav.classList.remove('hidden');
            if (header) header.classList.remove('hidden');
        } else {
            if (direction < 0) { // Scrolling up
                if (floatingNav) floatingNav.classList.remove('hidden');
                if (header) header.classList.remove('hidden');
            } else if (direction > 5) { // Scrolling down (with threshold)
                if (floatingNav) floatingNav.classList.add('hidden');
                if (header) header.classList.add('hidden');
            }
        }
        lastScrollY = currentScrollY;
    }, { passive: true });

    // Active Navigation Link Logic
    const navLinks = document.querySelectorAll('.floating-nav-link');

    function updateActiveNav() {
        const currentPath = window.location.pathname;
        const scrollY = window.scrollY;

        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href');
            const linkText = link.querySelector('span')?.innerText.toLowerCase();
            link.classList.remove('active');

            // 1. Início Logic
            if (linkText === 'início') {
                const isHome = currentPath === '/' || currentPath === '' || currentPath.includes('index.html');
                if (isHome && scrollY < 150) {
                    link.classList.add('active');
                }
            }
            // 2. Loja Logic
            else if (linkText === 'loja' && currentPath.includes('shop.html')) {
                link.classList.add('active');
            }
            // 3. Fragment Links (Sobre Nós, Contacto)
            else if (linkHref.includes('#')) {
                const targetId = linkHref.split('#')[1];
                const section = document.getElementById(targetId);

                if (section) {
                    const rect = section.getBoundingClientRect();
                    // If section is in the activation "zone" (roughly 150px from top)
                    if (rect.top <= 150 && rect.bottom >= 150) {
                        // Ensure it doesn't double-activate with Início at the very top
                        if (scrollY >= 150) {
                            link.classList.add('active');
                        }
                    }
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initial check
});
