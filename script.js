// ==========================================================================
// PREMIUM E-COMMERCE INTERACTIONS & STATE MANAGEMENT
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    // --- Product Database ---
    const products = [
        {
            id: 1,
            title: "AirFlow Max ANC Quloqchinlari",
            desc: "Active Noise-Cancelling (ANC) texnologiyasiga ega bo'lgan va 40 soatgacha batareya quvvatini ta'minlovchi premium simsiz quloqchinlar. Kristalldek tiniq ovoz va chuqur bas tizimi.",
            price: 299.00,
            oldPrice: 349.00,
            category: "audio",
            rating: 4.8,
            reviews: 124,
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=500",
            colors: ["#111827", "#e5e7eb", "#1e3a8a"],
            colorNames: ["Matte Black", "Platinum Silver", "Midnight Blue"],
            specs: {
                "Ulanish": "Bluetooth 5.3",
                "Batareya": "40 soat (ANC yoqilgan)",
                "Zaryadlash": "USB-C (Fast Charge)",
                "Kafolat": "1 yil"
            }
        },
        {
            id: 2,
            title: "Aura Pro Smart Watch",
            desc: "Doimiy yonib turuvchi AMOLED displey, EKG monitoringi, qon bosimi o'lchagich va 100+ sport rejimlari bilan jihozlangan aqlli soat. Titan korpus va suvga chidamli dizayn.",
            price: 199.00,
            oldPrice: null,
            category: "wearables",
            rating: 4.6,
            reviews: 88,
            image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=500",
            colors: ["#1f2937", "#f59e0b", "#10b981"],
            colorNames: ["Space Gray", "Amber Gold", "Forest Green"],
            specs: {
                "Displey": "1.43\" AMOLED Always-On",
                "Suvga chidamlilik": "5ATM (50 metr)",
                "Datchiklar": "EKG, SpO2, Puls",
                "Kafolat": "1 yil"
            }
        },
        {
            id: 3,
            title: "NeoMechanical Split Keyboard",
            desc: "Ergonomik ajratilgan dizayn, hot-swappable mexanik tugmalar va RGB orqa yoritish tizimiga ega dasturchilar va geymerlar uchun maxsus klaviatura. O'ta qulay yozish tajribasi.",
            price: 149.00,
            oldPrice: 179.00,
            category: "accessories",
            rating: 4.9,
            reviews: 62,
            image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=500",
            colors: ["#111827", "#ffffff"],
            colorNames: ["Carbon Black", "Arctic White"],
            specs: {
                "Tugmalar": "Cherry MX Brown (Mexanik)",
                "Ulanish": "Simsiz (2.4GHz) / USB-C",
                "Batareya": "Oylab xizmat qiladi",
                "Kafolat": "6 oy"
            }
        },
        {
            id: 4,
            title: "PixelPrecision Wireless Mouse",
            desc: "Har qanday yuzada ishlaydigan 16,000 DPI sensorli simsiz ergonomik sichqoncha. Tezkor aylantirish g'ildiragi va dasturlanadigan yon tugmalar bilan samaradorlikni oshiring.",
            price: 79.00,
            oldPrice: 99.00,
            category: "accessories",
            rating: 4.5,
            reviews: 140,
            image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=500",
            colors: ["#1f2937", "#4f46e5"],
            colorNames: ["Graphite Black", "Neon Indigo"],
            specs: {
                "Sensor": "16,000 DPI Optik",
                "Ulanish": "Simsiz + Bluetooth",
                "Og'irligi": "85 gramm",
                "Kafolat": "6 oy"
            }
        },
        {
            id: 5,
            title: "VividSound Bluetooth Dinamik",
            desc: "360 darajali atrof-muhit ovozi va IP67 chang va suv o'tkazmaslik sertifikatiga ega ko'chma dinamik. 24 soat davomida tinimsiz musiqa va kuchli bass zavqi.",
            price: 129.00,
            oldPrice: null,
            category: "audio",
            rating: 4.7,
            reviews: 45,
            image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=500",
            colors: ["#ef4444", "#3b82f6", "#111827"],
            colorNames: ["Sunset Red", "Ocean Blue", "Shadow Black"],
            specs: {
                "Ovoz quvvati": "30W Stereo",
                "Batareya": "24 soat",
                "Himoya": "IP67 Suv va Changga chidamli",
                "Kafolat": "1 yil"
            }
        },
        {
            id: 6,
            title: "VisionHub Thunderbolt Dok Stansiyasi",
            desc: "Noutbuklar uchun 12 teshikli premium Thunderbolt 4 dok stansiyasi. 8K displeylarni ulaydi va bir vaqtning o'zida noutbukingizni 96W quvvat bilan zaryadlaydi.",
            price: 249.00,
            oldPrice: 289.00,
            category: "electronics",
            rating: 4.8,
            reviews: 31,
            image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?q=80&w=500",
            colors: ["#6b7280"],
            colorNames: ["Space Aluminum"],
            specs: {
                "Portlar soni": "12 ta (HDMI, DP, USB-A, USB-C, SD, LAN)",
                "Quvvat berish": "96W Power Delivery",
                "Ulanish": "Thunderbolt 4 / USB 4",
                "Kafolat": "1 yil"
            }
        }
    ];

    // --- State Variables ---
    let cart = JSON.parse(localStorage.getItem('cartData')) || [];
    let recentlyViewed = JSON.parse(localStorage.getItem('recentProducts')) || [];
    let currentFilter = "all";
    let currentSearch = "";
    let currentSort = "default";

    // --- DOM Elements ---
    const productGrid = document.getElementById('productGrid');
    const filterButtons = document.querySelectorAll('.btn-filter');
    const shopSearch = document.getElementById('shopSearch');
    const sortSelect = document.getElementById('sortSelect');
    
    // Cart Drawer Elements
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartItemsList = document.getElementById('cartItemsList');
    const emptyCartMsg = document.getElementById('emptyCartMsg');
    const cartBadge = document.getElementById('cartBadge');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');
    const cartDrawerFooter = document.getElementById('cartDrawerFooter');

    // Theme Switcher Elements
    const themeToggleBtn = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const htmlElement = document.documentElement;

    // Checkout Modals Elements
    const checkoutBtn = document.getElementById('checkoutBtn');
    const checkoutModalEl = document.getElementById('checkoutModal');
    const checkoutModal = new bootstrap.Modal(checkoutModalEl);
    const checkoutFormWrap = document.getElementById('checkoutFormWrap');
    const checkoutSuccessWrap = document.getElementById('checkoutSuccessWrap');
    const checkoutForm = document.getElementById('checkoutForm');
    const checkoutItemCount = document.getElementById('checkoutItemCount');
    const checkoutTotalVal = document.getElementById('checkoutTotalVal');
    
    // Success Details
    const successCustName = document.getElementById('successCustName');
    const successCustEmail = document.getElementById('successCustEmail');
    const receiptOrderId = document.getElementById('receiptOrderId');
    const receiptAddress = document.getElementById('receiptAddress');
    const receiptTotal = document.getElementById('receiptTotal');
    const successCloseBtn = document.getElementById('successCloseBtn');
    const closeCheckoutModalBtn = document.getElementById('closeCheckoutModalBtn');

    // Quick View Modal
    const quickViewModalEl = document.getElementById('quickViewModal');
    const quickViewModal = new bootstrap.Modal(quickViewModalEl);
    const quickViewContent = document.getElementById('quickViewContent');

    // Recently Viewed DOM Elements
    const recentlyViewedSection = document.getElementById('recentlyViewedSection');
    const recentGrid = document.getElementById('recentGrid');
    const clearRecentBtn = document.getElementById('clearRecentBtn');

    // --- Recently Viewed Products Actions ---
    function addToRecent(productId) {
        // Filter out if already in history
        recentlyViewed = recentlyViewed.filter(id => id !== productId);
        // Add to front of history list
        recentlyViewed.unshift(productId);
        // Keep maximum 4 items
        recentlyViewed = recentlyViewed.slice(0, 4);
        // Save to LocalStorage
        localStorage.setItem('recentProducts', JSON.stringify(recentlyViewed));
        // Re-render history UI
        renderRecentlyViewed();
    }

    function renderRecentlyViewed() {
        if (!recentlyViewedSection || !recentGrid) return;

        if (recentlyViewed.length === 0) {
            recentlyViewedSection.style.display = 'none';
            return;
        }

        recentlyViewedSection.style.display = 'block';

        const recentProducts = recentlyViewed.map(id => products.find(p => p.id === id)).filter(Boolean);

        recentGrid.innerHTML = recentProducts.map(p => {
            const saleBadge = p.oldPrice ? `<span class="product-badge-sale" style="font-size:0.65rem; padding: 0.2rem 0.5rem; top:10px; left:10px;">Chegirma</span>` : '';
            const oldPriceMarkup = p.oldPrice ? `<span class="product-old-price" style="font-size:0.8rem;">$${p.oldPrice.toFixed(2)}</span>` : '';
            
            return `
                <div class="col-lg-3 col-md-6 col-6">
                    <div class="product-card" style="border-radius: 14px;">
                        <div class="product-img-wrap" style="border-top-left-radius: 14px; border-top-right-radius: 14px; aspect-ratio: 1.1/1;">
                            <img src="${p.image}" alt="${p.title}" loading="lazy">
                            ${saleBadge}
                            <div class="product-actions-overlay">
                                <button class="btn-action-round quick-view-btn-recent" data-id="${p.id}" style="width:36px; height:36px; font-size:0.9rem;" title="Tezkor ko'rish" aria-label="Tezkor ko'rish">
                                    <i class="bi bi-eye"></i>
                                </button>
                            </div>
                        </div>
                        <div class="product-body" style="padding: 1rem;">
                            <span class="product-cat" style="font-size:0.65rem;">${p.category}</span>
                            <h5 class="product-title" style="font-size:0.9rem; margin-bottom: 0.25rem;" title="${p.title}">${p.title}</h5>
                            <div class="product-price-box" style="margin-top:auto; padding-top: 0.5rem;">
                                <span class="product-price" style="font-size:1rem;">$${p.price.toFixed(2)}</span>
                                ${oldPriceMarkup}
                            </div>
                        </div>
                        <div class="product-footer-action" style="padding: 0.75rem 1rem;">
                            <button class="btn-add-cart-outline add-to-cart-recent" data-id="${p.id}" style="font-size:0.8rem; padding: 0.4rem;">
                                <i class="bi bi-bag-plus"></i> Savatchaga
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Bind events for recent cards
        recentGrid.querySelectorAll('.quick-view-btn-recent').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                openQuickView(id);
            });
        });

        recentGrid.querySelectorAll('.add-to-cart-recent').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                addToCart(id);
            });
        });
    }

    if (clearRecentBtn) {
        clearRecentBtn.addEventListener('click', () => {
            recentlyViewed = [];
            localStorage.removeItem('recentProducts');
            renderRecentlyViewed();
        });
    }

    // --- Dynamic Catalogue Rendering ---
    function renderProducts() {
        let filteredProducts = products.filter(p => {
            const matchesFilter = currentFilter === "all" || p.category === currentFilter;
            const matchesSearch = p.title.toLowerCase().includes(currentSearch) || 
                                  p.desc.toLowerCase().includes(currentSearch);
            return matchesFilter && matchesSearch;
        });

        // Sorting
        if (currentSort === "price-low") {
            filteredProducts.sort((a, b) => a.price - b.price);
        } else if (currentSort === "price-high") {
            filteredProducts.sort((a, b) => b.price - a.price);
        } else if (currentSort === "rating") {
            filteredProducts.sort((a, b) => b.rating - a.rating);
        }

        if (filteredProducts.length === 0) {
            productGrid.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-search-heart fs-1 text-muted"></i>
                    <p class="mt-3 text-muted">Mahsulotlar topilmadi. Boshqa so'z yozib ko'ring.</p>
                </div>
            `;
            return;
        }

        productGrid.innerHTML = filteredProducts.map(p => {
            const saleBadge = p.oldPrice ? `<span class="product-badge-sale">Chegirma</span>` : '';
            const oldPriceMarkup = p.oldPrice ? `<span class="product-old-price">$${p.oldPrice.toFixed(2)}</span>` : '';
            
            // Build stars
            let starsHTML = '';
            for (let i = 1; i <= 5; i++) {
                if (i <= Math.floor(p.rating)) {
                    starsHTML += '<i class="bi bi-star-fill"></i>';
                } else if (i - 0.5 <= p.rating) {
                    starsHTML += '<i class="bi bi-star-half"></i>';
                } else {
                    starsHTML += '<i class="bi bi-star"></i>';
                }
            }

            return `
                <div class="col-lg-4 col-md-6 col-12">
                    <div class="product-card">
                        <div class="product-img-wrap">
                            <img src="${p.image}" alt="${p.title}" loading="lazy">
                            ${saleBadge}
                            <div class="product-actions-overlay">
                                <button class="btn-action-round quick-view-btn" data-id="${p.id}" title="Tezkor ko'rish" aria-label="Tezkor ko'rish">
                                    <i class="bi bi-eye"></i>
                                </button>
                                <button class="btn-action-round add-to-cart-quick" data-id="${p.id}" title="Savatchaga qo'shish" aria-label="Savatchaga qo'shish">
                                    <i class="bi bi-cart-plus"></i>
                                </button>
                            </div>
                        </div>
                        <div class="product-body">
                            <span class="product-cat">${p.category}</span>
                            <h4 class="product-title">${p.title}</h4>
                            <div class="product-rating">
                                ${starsHTML}
                                <span class="product-reviews">(${p.reviews} baho)</span>
                            </div>
                            <div class="product-price-box">
                                <span class="product-price">$${p.price.toFixed(2)}</span>
                                ${oldPriceMarkup}
                            </div>
                        </div>
                        <div class="product-footer-action">
                            <button class="btn-add-cart-outline add-to-cart-btn" data-id="${p.id}">
                                <i class="bi bi-bag-plus"></i> Savatchaga qo'shish
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        // Rebind events
        bindProductEvents();
    }

    // Bind event listeners to dynamically rendered cards
    function bindProductEvents() {
        document.querySelectorAll('.add-to-cart-quick, .add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(btn.getAttribute('data-id'));
                addToCart(id);
                addToRecent(id);
                // Trigger button animation feedback
                const icon = btn.querySelector('i');
                if (icon) {
                    icon.classList.remove('bi-bag-plus', 'bi-cart-plus');
                    icon.classList.add('bi-check-lg');
                    btn.classList.add('btn-success');
                    setTimeout(() => {
                        icon.classList.remove('bi-check-lg');
                        icon.classList.add(btn.classList.contains('add-to-cart-btn') ? 'bi-bag-plus' : 'bi-cart-plus');
                        btn.classList.remove('btn-success');
                    }, 1000);
                }
            });
        });

        document.querySelectorAll('.quick-view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                openQuickView(id);
                addToRecent(id);
            });
        });
    }

    // --- Search & Filtering Handlers ---
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            renderProducts();
        });
    });

    // Handle clicks on Category cards too (scrolling to shop)
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const filterVal = card.getAttribute('data-filter');
            const targetBtn = Array.from(filterButtons).find(btn => btn.getAttribute('data-filter') === filterVal);
            if (targetBtn) {
                targetBtn.click();
                document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    shopSearch.addEventListener('input', (e) => {
        currentSearch = e.target.value.toLowerCase().trim();
        renderProducts();
    });

    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderProducts();
    });

    // --- Cart Functions ---
    function addToCart(productId, qty = 1, selectedColorIndex = 0) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const colorSelected = product.colorNames[selectedColorIndex] || product.colorNames[0] || "Default";
        
        // Check if item already in cart
        const existingItem = cart.find(item => item.product.id === productId && item.color === colorSelected);
        
        if (existingItem) {
            existingItem.qty += qty;
        } else {
            cart.push({
                product: product,
                qty: qty,
                color: colorSelected
            });
        }

        saveCart();
        updateCartUI();
        openCartDrawer();
    }

    function removeCartItem(productId, color) {
        cart = cart.filter(item => !(item.product.id === productId && item.color === color));
        saveCart();
        updateCartUI();
    }

    function updateCartItemQty(productId, color, change) {
        const item = cart.find(item => item.product.id === productId && item.color === color);
        if (!item) return;

        item.qty += change;
        if (item.qty <= 0) {
            removeCartItem(productId, color);
        } else {
            saveCart();
            updateCartUI();
        }
    }

    function saveCart() {
        localStorage.setItem('cartData', JSON.stringify(cart));
    }

    function updateCartUI() {
        // Count items
        const totalItemsCount = cart.reduce((acc, item) => acc + item.qty, 0);
        cartBadge.innerText = totalItemsCount;
        
        if (totalItemsCount === 0) {
            emptyCartMsg.style.display = 'block';
            cartItemsList.style.display = 'none';
            cartDrawerFooter.style.display = 'none';
        } else {
            emptyCartMsg.style.display = 'none';
            cartItemsList.style.display = 'block';
            cartDrawerFooter.style.display = 'block';

            // Calculate Subtotal
            const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);
            cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;
            cartTotal.innerText = `$${subtotal.toFixed(2)}`;

            // Populate Item markup
            cartItemsList.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-img">
                        <img src="${item.product.image}" alt="${item.product.title}">
                    </div>
                    <div class="cart-item-info">
                        <h6 class="cart-item-title">${item.product.title}</h6>
                        <small class="text-secondary d-block mb-1" style="font-size: 0.75rem;">Mavzu: ${item.color}</small>
                        <span class="cart-item-price">$${item.product.price.toFixed(2)}</span>
                        
                        <div class="cart-qty-selector">
                            <button class="cart-qty-btn qty-minus" data-id="${item.product.id}" data-color="${item.color}">-</button>
                            <span class="cart-qty-val">${item.qty}</span>
                            <button class="cart-qty-btn qty-plus" data-id="${item.product.id}" data-color="${item.color}">+</button>
                        </div>
                    </div>
                    <button class="btn-remove-item remove-item-btn" data-id="${item.product.id}" data-color="${item.color}" aria-label="O'chirish">
                        <i class="bi bi-trash3-fill"></i>
                    </button>
                </div>
            `).join('');

            // Bind item modifiers
            bindCartModifiers();
        }
    }

    function bindCartModifiers() {
        document.querySelectorAll('.qty-minus').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const color = btn.getAttribute('data-color');
                updateCartItemQty(id, color, -1);
            });
        });

        document.querySelectorAll('.qty-plus').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const color = btn.getAttribute('data-color');
                updateCartItemQty(id, color, 1);
            });
        });

        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const color = btn.getAttribute('data-color');
                removeCartItem(id, color);
            });
        });
    }

    // Drawer Toggles
    function openCartDrawer() {
        cartDrawer.classList.add('active');
        cartDrawerOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove('active');
        cartDrawerOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    cartToggleBtn.addEventListener('click', openCartDrawer);
    cartCloseBtn.addEventListener('click', closeCartDrawer);
    cartDrawerOverlay.addEventListener('click', closeCartDrawer);

    // --- Quick View Modal Populator ---
    function openQuickView(id) {
        const product = products.find(p => p.id === id);
        if (!product) return;

        // Build Stars HTML
        let starsHTML = '';
        for (let i = 1; i <= 5; i++) {
            if (i <= Math.floor(product.rating)) {
                starsHTML += '<i class="bi bi-star-fill text-warning"></i>';
            } else if (i - 0.5 <= product.rating) {
                starsHTML += '<i class="bi bi-star-half text-warning"></i>';
            } else {
                starsHTML += '<i class="bi bi-star text-warning"></i>';
            }
        }

        // Build Colors Markup
        const colorsHTML = product.colors.map((c, idx) => `
            <div class="color-option ${idx === 0 ? 'active' : ''}" style="background-color: ${c}" data-index="${idx}" title="${product.colorNames[idx]}"></div>
        `).join('');

        // Build Specs table rows
        const specsHTML = Object.entries(product.specs).map(([key, val]) => `
            <tr>
                <td class="text-secondary fw-semibold py-2" style="font-size:0.85rem;">${key}:</td>
                <td class="py-2" style="font-size:0.85rem;">${val}</td>
            </tr>
        `).join('');

        const discountBadgeMarkup = product.oldPrice ? `<span class="badge bg-danger ms-2" style="font-size: 0.75rem;">-${Math.round((1 - product.price/product.oldPrice)*100)}% Chegirma</span>` : '';
        const oldPriceMarkup = product.oldPrice ? `<span class="text-decoration-line-through text-muted ms-2 fs-6">$${product.oldPrice.toFixed(2)}</span>` : '';

        quickViewContent.innerHTML = `
            <div class="col-md-6 col-12">
                <div class="quick-view-img">
                    <img src="${product.image}" alt="${product.title}" class="img-fluid w-100 h-100 object-fit-cover">
                </div>
            </div>
            <div class="col-md-6 col-12 d-flex flex-column justify-content-center">
                <div class="quick-view-details">
                    <span class="text-uppercase text-secondary tracking-wider" style="font-size: 0.75rem; font-weight: 700;">${product.category}</span>
                    <h3 class="fw-bold mt-1 mb-2">${product.title}</h3>
                    
                    <div class="d-flex align-items-center mb-3">
                        <div class="me-2">${starsHTML}</div>
                        <span class="text-muted" style="font-size: 0.8rem;">(${product.reviews} baho)</span>
                    </div>

                    <div class="d-flex align-items-baseline mb-4">
                        <span class="h3 fw-bold text-success">$${product.price.toFixed(2)}</span>
                        ${oldPriceMarkup}
                        ${discountBadgeMarkup}
                    </div>

                    <p class="text-muted leading-relaxed mb-4" style="font-size: 0.92rem;">${product.desc}</p>
                    
                    ${product.colors.length > 0 ? `
                        <div class="mb-4">
                            <span class="d-block form-label-custom mb-2">Tanlangan rang: <span class="text-primary fw-semibold" id="qvSelectedColorName">${product.colorNames[0] || ''}</span></span>
                            <div class="color-options-wrap" id="qvColorsWrap">
                                ${colorsHTML}
                            </div>
                        </div>
                    ` : ''}

                    <div class="mb-4">
                        <h6 class="fw-bold text-sm border-bottom pb-2 mb-2">Tavsiflar</h6>
                        <table class="w-100">
                            ${specsHTML}
                        </table>
                    </div>

                    <div class="row g-2 align-items-center mt-3">
                        <div class="col-md-4 col-12">
                            <div class="input-group border rounded-3" style="padding: 4px;">
                                <button class="btn btn-sm border-0 py-2 w-25" id="qvQtyMinus" aria-label="Kamaytirish">-</button>
                                <span class="flex-grow-1 text-center align-self-center fw-bold" id="qvQtyVal">1</span>
                                <button class="btn btn-sm border-0 py-2 w-25" id="qvQtyPlus" aria-label="Ko'paytirish">+</button>
                            </div>
                        </div>
                        <div class="col-md-8 col-12">
                            <button class="btn btn-premium w-100 py-3" id="qvAddToCartBtn">
                                Savatchaga qo'shish <i class="bi bi-bag-plus ms-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Interactive details variables
        let selectedColorIdx = 0;
        let qtyVal = 1;

        // Color selector bind
        const qvColorsWrap = document.getElementById('qvColorsWrap');
        const qvSelectedColorName = document.getElementById('qvSelectedColorName');
        if (qvColorsWrap) {
            qvColorsWrap.querySelectorAll('.color-option').forEach(option => {
                option.addEventListener('click', (e) => {
                    qvColorsWrap.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
                    option.classList.add('active');
                    selectedColorIdx = parseInt(option.getAttribute('data-index'));
                    qvSelectedColorName.innerText = product.colorNames[selectedColorIdx];
                });
            });
        }

        // Qty bindings
        const qvQtyVal = document.getElementById('qvQtyVal');
        document.getElementById('qvQtyMinus').addEventListener('click', () => {
            if (qtyVal > 1) {
                qtyVal--;
                qvQtyVal.innerText = qtyVal;
            }
        });

        document.getElementById('qvQtyPlus').addEventListener('click', () => {
            qtyVal++;
            qvQtyVal.innerText = qtyVal;
        });

        // Add to Cart binder
        document.getElementById('qvAddToCartBtn').addEventListener('click', () => {
            addToCart(product.id, qtyVal, selectedColorIdx);
            quickViewModal.hide();
        });

        quickViewModal.show();
    }

    // --- Checkout Flow & Form ---
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;

        closeCartDrawer();

        const totalItemsCount = cart.reduce((acc, item) => acc + item.qty, 0);
        const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);

        checkoutItemCount.innerText = `${totalItemsCount} ta`;
        checkoutTotalVal.innerText = `$${subtotal.toFixed(2)}`;

        // Reset form
        checkoutForm.reset();
        checkoutFormWrap.style.display = 'block';
        checkoutSuccessWrap.style.display = 'none';

        checkoutModal.show();
    });

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Customer details
        const name = document.getElementById('custName').value;
        const email = document.getElementById('custEmail').value;
        const address = document.getElementById('custAddress').value;
        const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.qty), 0);

        // Simulated loader
        const submitBtn = checkoutForm.querySelector('button[type="submit"]');
        const oldBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> To'lov tekshirilmoqda...`;

        setTimeout(() => {
            // Fill success modal
            successCustName.innerText = name;
            successCustEmail.innerText = email;
            receiptAddress.innerText = address;
            receiptTotal.innerText = `$${subtotal.toFixed(2)}`;
            receiptOrderId.innerText = `#ORD-${Math.floor(100000 + Math.random() * 900000)}`;

            // Switch slides
            checkoutFormWrap.style.display = 'none';
            checkoutSuccessWrap.style.display = 'block';

            // Clear Cart
            cart = [];
            saveCart();
            updateCartUI();
        }, 1500);
    });

    // Close checkout actions
    successCloseBtn.addEventListener('click', () => {
        checkoutModal.hide();
    });

    // Format card input typing
    const cardNumInput = document.getElementById('cardNum');
    if (cardNumInput) {
        cardNumInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formatted = [];
            for (let i = 0; i < value.length; i += 4) {
                formatted.push(value.substring(i, i + 4));
            }
            e.target.value = formatted.join(' ');
        });
    }

    const cardExpiryInput = document.getElementById('cardExpiry');
    if (cardExpiryInput) {
        cardExpiryInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            if (value.length > 2) {
                e.target.value = value.substring(0, 2) + '/' + value.substring(2, 4);
            } else {
                e.target.value = value;
            }
        });
    }

    // --- Dark & Light Mode Toggle ---
    const savedTheme = localStorage.getItem('theme');
    
    // Check initial system settings if no theme saved
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const defaultTheme = prefersDark ? 'dark' : 'light';
        htmlElement.setAttribute('data-theme', defaultTheme);
        updateThemeIcon(defaultTheme);
    }

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'bi bi-moon-stars-fill';
        } else {
            themeIcon.className = 'bi bi-sun-fill';
        }
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed to keep performance high
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Initial Startup Render ---
    renderProducts();
    updateCartUI();
    renderRecentlyViewed();
});
