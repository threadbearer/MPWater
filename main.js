document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Animate hamburger to X
        const spans = mobileBtn.querySelectorAll('span');
        spans[0].style.transform = navLinks.classList.contains('active') ? 'rotate(45deg) translate(5px, 5px)' : 'none';
        spans[1].style.opacity = navLinks.classList.contains('active') ? '0' : '1';
        spans[2].style.transform = navLinks.classList.contains('active') ? 'rotate(-45deg) translate(7px, -6px)' : 'none';
    });

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                navLinks.classList.remove('active'); // Close menu on click
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animatedElements = document.querySelectorAll('.feature-card, .location-card, .product-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Product Data & Rendering Logic
    const products = [
        // Water Essentials
        {
            name: "9.8 pH Alkaline Water",
            category: "water-gear",
            image: "images/alkaline-water.webp",
            desc: "Premium high-pH alkaline water for optimal hydration."
        },
        {
            name: "5 Gallon Glass Jug",
            category: "water-gear",
            image: "images/glass-jugs.webp",
            desc: "Durable high quality glass water jugs."
        },
        {
            name: "BPA-Free Containers",
            category: "water-gear",
            image: "images/bottles-and-jugs.webp",
            desc: "5 gallon jugs and assorted water bottles."
        },
        {
            name: "Water Coolers",
            category: "water-gear",
            image: "images/water-coolers.webp",
            desc: "Temperature controlled water dispensers."
        },
        {
            name: "Jug Stands",
            category: "water-gear",
            image: "images/jug-stands.webp",
            desc: "Sturdy wooden and metal storage solutions."
        },

        // Health & Beauty
        {
            name: "Natural Remedies",
            category: "health-beauty",
            image: "images/natural_remedies.webp",
            desc: "Organic supplements and natural health solutions."
        },
        {
            name: "Herbal Teas",
            category: "health-beauty",
            image: "images/tea.webp",
            desc: "A variety of herbal teas for wellness."
        },
        {
            name: "Makeup & Nail Polish",
            category: "health-beauty",
            image: "images/makeup.webp",
            desc: "Beauty range with a variety of colors."
        },
        {
            name: "Natural Incense",
            category: "health-beauty",
            image: "images/incense.webp",
            desc: "Large selection of incense and essential oils."
        },

        // Snacks & Drinks
        {
            name: "Snacks & Chips",
            category: "snacks",
            image: "images/snacks.webp",
            desc: "Hot Cheetos, chips, and Mexican candy."
        },
        {
            name: "Ice Cream & Paletas",
            category: "snacks",
            image: "images/paletas.webp",
            desc: "Frozen treats, ice cream, and ice."
        },
        {
            name: "Soft Drinks",
            category: "snacks",
            image: "images/beverages.webp",
            desc: "Energy drinks, Gatorade, sodas, and juices."
        },

        // Lifestyle & Gifts
        {
            name: "Electronic Accessories",
            category: "lifestyle",
            image: "images/electronics-assessories.webp",
            desc: "Chargers, headphones, and batteries."
        },
        {
            name: "Stylish Hats",
            category: "lifestyle",
            image: "images/hats.webp",
            desc: "Adjustable hats in various styles."
        },
        {
            name: "Earrings & Jewelry",
            category: "lifestyle",
            image: "images/earrings.webp",
            desc: "Diamond cut studs and lifestyle accessories."
        },
        {
            name: "Sunglasses",
            category: "lifestyle",
            image: "images/sunglasses.webp",
            desc: "Eye protection in many modern styles."
        },
        {
            name: "Air Fresheners",
            category: "lifestyle",
            image: "images/air-fresheners.webp",
            desc: "Little Trees and assorted car fragrances."
        },
        {
            name: "Cleaning Supplies",
            category: "lifestyle",
            image: "images/cleaning-supply.webp",
            desc: "Detergents, sponges, and household items."
        }
    ];

    const productGrid = document.getElementById('productGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProducts(filter = 'all') {
        if (!productGrid) return;
        productGrid.innerHTML = '';

        const filtered = filter === 'all'
            ? products
            : products.filter(p => p.category === filter);

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            card.innerHTML = `
                <img src="${product.image}" alt="${product.name}" class="product-img" width="1024" height="1024" loading="lazy" decoding="async" onerror="this.src='https://placehold.co/400x300?text=Image+Not+Found'">
                <div class="product-info">
                    <h4>${product.name}</h4>
                    <p>${product.desc}</p>
                </div>
            `;
            productGrid.appendChild(card);

            // Re-observe new elements for animations
            observer.observe(card);
        });
    }

    // Event Listeners for Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });

    // Initial Render
    renderProducts();
});
