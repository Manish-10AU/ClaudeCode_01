// Product Data - Replace with your actual products later
const products = [
    {
        id: 1,
        name: "Solitaire Diamond Ring",
        category: "rings",
        type: "engagement",
        metal: "platinum",
        description: "Elegant solitaire diamond ring with premium cut",
        price: "₹2,50,000",
        icon: "💍"
    },
    {
        id: 2,
        name: "Lab Diamond Engagement Ring",
        category: "diamonds",
        type: "engagement",
        metal: "18k-gold",
        description: "Certified lab-grown diamond with brilliant sparkle",
        price: "₹1,85,000",
        icon: "💎"
    },
    {
        id: 3,
        name: "22K Gold Chain",
        category: "chains",
        type: "chains",
        metal: "22k-gold",
        description: "Classic 22K gold chain with intricate design",
        price: "₹65,000",
        icon: "⛓️"
    },
    {
        id: 4,
        name: "Three-Stone Diamond Ring",
        category: "rings",
        type: "rings",
        metal: "white-gold",
        description: "Beautiful three-stone design with natural diamonds",
        price: "₹3,25,000",
        icon: "💍"
    },
    {
        id: 5,
        name: "Halo Diamond Ring",
        category: "diamonds",
        type: "engagement",
        metal: "platinum",
        description: "Stunning halo setting with lab-grown center diamond",
        price: "₹2,75,000",
        icon: "💎"
    },
    {
        id: 6,
        name: "Delicate Gold Chain",
        category: "chains",
        type: "chains",
        metal: "22k-gold",
        description: "Lightweight delicate 22K gold chain for everyday wear",
        price: "₹45,000",
        icon: "⛓️"
    },
    {
        id: 7,
        name: "Custom Engagement Ring",
        category: "rings",
        type: "engagement",
        metal: "18k-gold",
        description: "Build your own custom engagement ring",
        price: "Contact for pricing",
        icon: "💍"
    },
    {
        id: 8,
        name: "Fancy Colored Diamond",
        category: "diamonds",
        type: "diamonds",
        metal: "platinum",
        description: "Rare fancy colored lab diamond",
        price: "₹4,00,000",
        icon: "💎"
    }
];

// Fuzzy Search Function
function fuzzySearch(query, items, searchKey) {
    if (!query) return items;

    const lowerQuery = query.toLowerCase();
    return items.filter(item => {
        const text = item[searchKey].toLowerCase();
        let matches = 0;
        let queryIndex = 0;

        for (let i = 0; i < text.length && queryIndex < lowerQuery.length; i++) {
            if (text[i] === lowerQuery[queryIndex]) {
                matches++;
                queryIndex++;
            }
        }

        return queryIndex === lowerQuery.length;
    });
}

// Render Products
function renderProducts(filteredProducts = products) {
    const grid = document.getElementById('productsGrid');

    if (filteredProducts.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #d4af37; padding: 40px;">No products found. Try adjusting your filters.</p>';
        return;
    }

    grid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-type="${product.type}" data-metal="${product.metal}">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-metal">Metal: ${product.metal.replace('-', ' ').toUpperCase()}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">${product.price}</div>
                <div class="product-actions">
                    <button class="product-action" onclick="contactViaWhatsApp('${product.name}')">
                        <i class="fab fa-whatsapp"></i> WhatsApp
                    </button>
                    <button class="product-action" onclick="contactViaCall()">
                        <i class="fas fa-phone"></i> Call
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Products
function filterProducts() {
    const typeFilter = document.getElementById('typeFilter').value;
    const metalFilter = document.getElementById('metalFilter').value;

    let filtered = products;

    if (typeFilter) {
        filtered = filtered.filter(p => p.type === typeFilter);
    }

    if (metalFilter) {
        filtered = filtered.filter(p => p.metal === metalFilter);
    }

    renderProducts(filtered);
}

// Contact Functions
function contactViaWhatsApp(productName) {
    const message = `Hi BR Jewels, I'm interested in the "${productName}" from your collection.`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/91XXXXXXXXXX?text=${encoded}`, '_blank');
}

function contactViaCall() {
    window.location.href = 'tel:+91XXXXXXXXXX';
}

// Search Functionality
document.getElementById('searchInput')?.addEventListener('keyup', (e) => {
    const query = e.target.value;
    const results = fuzzySearch(query, products, 'name');
    renderProducts(results);
});

// Filter Listeners
document.getElementById('typeFilter')?.addEventListener('change', filterProducts);
document.getElementById('metalFilter')?.addEventListener('change', filterProducts);

// Category Click Filtering
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const filter = card.dataset.filter;
        document.getElementById('typeFilter').value = filter;
        filterProducts();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    });
});

// Initial Render
renderProducts();

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Active Nav Link
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}` || (current === '' && link.getAttribute('href') === '/')) {
            link.classList.add('active');
        }
    });
});
