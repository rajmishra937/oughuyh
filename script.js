// Neel Kamal - Jaipur Blue Pottery JavaScript (Modules 6 & 7)

document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });
    }

    // 2. Home Page Newsletter Form
    const newsletterBtn = document.getElementById("newsletter-btn");
    const newsletterEmail = document.getElementById("newsletter-email");
    const newsletterMsg = document.getElementById("newsletter-msg");

    if (newsletterBtn && newsletterEmail && newsletterMsg) {
        newsletterBtn.addEventListener("click", function () {
            const emailVal = newsletterEmail.value.trim();
            if (emailVal === "" || emailVal.indexOf("@") === -1) {
                newsletterMsg.textContent = "Please enter a valid email address.";
            } else {
                newsletterMsg.textContent = "Thank you for subscribing! Check your inbox for your 10% welcome code.";
                newsletterEmail.value = "";
            }
        });
    }

    // 3. Shop Page: Product Data, Filter, Sort, Search, Quick View & Cart
    const shopGrid = document.getElementById("shop-product-grid");

    if (shopGrid) {
        const products = [
            {
                id: 1,
                name: "Royal Cobalt Floral Plate",
                category: "plates",
                price: 850,
                rating: "4.9 / 5",
                bestsellerRank: 1,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.10.jpeg",
                desc: "Hand-painted dinner and display plate featuring traditional Jaipur cobalt floral motifs.",
                material: "Quartz stone powder, powdered glass, natural glaze",
                size: "10 inch diameter",
                care: "Hand wash gently with mild soap. Not microwave safe."
            },
            {
                id: 2,
                name: "Jaipur Peacock Vase",
                category: "vases",
                price: 1450,
                rating: "4.8 / 5",
                bestsellerRank: 2,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.13.jpeg",
                desc: "Tall decorative vase with hand-drawn floral and paisley patterns in deep cobalt blue.",
                material: "Quartz-based Jaipur Blue Pottery",
                size: "9 inch height",
                care: "Wipe with a soft damp cloth."
            },
            {
                id: 3,
                name: "Lotus Serving Bowl",
                category: "bowls",
                price: 720,
                rating: "4.7 / 5",
                bestsellerRank: 3,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.10.jpeg",
                desc: "Ideal for salads, snacks, or table decor with a glossy lead-free finish.",
                material: "Quartz stone powder and natural mineral pigments",
                size: "7 inch diameter",
                care: "Gentle hand wash only."
            },
            {
                id: 4,
                name: "Royal Tea Set (6 Pcs)",
                category: "teasets",
                price: 2899,
                rating: "5.0 / 5",
                bestsellerRank: 4,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.10.jpeg",
                desc: "Includes 1 teapot and 5 cups hand-painted by master Jaipur artisans.",
                material: "Glazed Jaipur Blue Pottery",
                size: "Teapot 600ml, Cups 150ml each",
                care: "Rinse with warm water; avoid sudden temperature shocks."
            },
            {
                id: 5,
                name: "Mughal Arch Wall Tile",
                category: "tiles",
                price: 450,
                rating: "4.8 / 5",
                bestsellerRank: 5,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.11.jpeg",
                desc: "Decorative peacock and floral wall piece inspired by royal Jaipur palaces.",
                material: "Fired quartz ceramic",
                size: "6 x 6 inches",
                care: "Wipe clean with a dry or damp cloth."
            },
            {
                id: 6,
                name: "Cobalt Spice Jar",
                category: "decor",
                price: 680,
                rating: "4.6 / 5",
                bestsellerRank: 6,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.13.jpeg",
                desc: "Traditional jar with a fitted lid for dry spices, sugar, or kitchen shelf styling.",
                material: "Quartz stone powder and clear glaze",
                size: "5 inch height",
                care: "Hand wash and air dry."
            },
            {
                id: 7,
                name: "Festive Diya Set (4 Pcs)",
                category: "decor",
                price: 550,
                rating: "4.9 / 5",
                bestsellerRank: 7,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.13.jpeg",
                desc: "Reusable hand-painted diyas for Diwali, pooja rooms, and wedding gifting.",
                material: "Jaipur Blue Pottery",
                size: "3 inch diameter each",
                care: "Wash gently after use."
            },
            {
                id: 8,
                name: "Floral Coaster Set (4 Pcs)",
                category: "tiles",
                price: 600,
                rating: "4.7 / 5",
                bestsellerRank: 8,
                image: "images/WhatsApp Image 2026-12-10 at 22.20.11.jpeg",
                desc: "Protect your wooden tables in style with four vibrant cobalt coasters.",
                material: "Glazed quartz ceramic",
                size: "4 x 4 inches",
                care: "Wipe with a damp cloth."
            }
        ];

        let currentCategory = "all";
        let currentSort = "bestseller";
        let currentSearch = "";
        let cart = [];
        let activeModalProductId = null;

        const cartListEl = document.getElementById("cart-items-list");
        const cartTotalEl = document.getElementById("cart-total");
        const navCartCount = document.getElementById("nav-cart-count");

        const modalEl = document.getElementById("product-modal");
        const modalImg = document.getElementById("modal-img");
        const modalTitle = document.getElementById("modal-title");
        const modalPrice = document.getElementById("modal-price");
        const modalDesc = document.getElementById("modal-desc");
        const modalMaterial = document.getElementById("modal-material");
        const modalSize = document.getElementById("modal-size");
        const modalCare = document.getElementById("modal-care");
        const modalAddBtn = document.getElementById("modal-add-btn");
        const closeModalBtn = document.getElementById("close-modal-btn");

        function renderProducts() {
            const filtered = [];
            for (let i = 0; i < products.length; i++) {
                const item = products[i];
                const matchesCategory = currentCategory === "all" || item.category === currentCategory;
                const matchesSearch = item.name.toLowerCase().indexOf(currentSearch.toLowerCase()) !== -1;
                if (matchesCategory && matchesSearch) {
                    filtered.push(item);
                }
            }

            for (let i = 0; i < filtered.length; i++) {
                for (let j = i + 1; j < filtered.length; j++) {
                    let shouldSwap = false;
                    if (currentSort === "low-high" && filtered[i].price > filtered[j].price) {
                        shouldSwap = true;
                    } else if (currentSort === "high-low" && filtered[i].price < filtered[j].price) {
                        shouldSwap = true;
                    } else if (currentSort === "bestseller" && filtered[i].bestsellerRank > filtered[j].bestsellerRank) {
                        shouldSwap = true;
                    }
                    if (shouldSwap) {
                        const temp = filtered[i];
                        filtered[i] = filtered[j];
                        filtered[j] = temp;
                    }
                }
            }

            shopGrid.textContent = "";

            if (filtered.length === 0) {
                const emptyMsg = document.createElement("p");
                emptyMsg.textContent = "No products found matching your search.";
                shopGrid.appendChild(emptyMsg);
                return;
            }

            for (let i = 0; i < filtered.length; i++) {
                const p = filtered[i];
                const card = document.createElement("article");
                card.classList.add("card", "product-card");

                const img = document.createElement("img");
                img.setAttribute("src", p.image);
                img.setAttribute("alt", p.name);

                const title = document.createElement("h3");
                title.textContent = p.name;

                const price = document.createElement("p");
                price.classList.add("price");
                price.textContent = `Rs. ${p.price}`;

                const rating = document.createElement("p");
                rating.classList.add("rating");
                rating.textContent = `Rating: ${p.rating}`;

                const btnRow = document.createElement("div");
                btnRow.classList.add("button-row");

                const addBtn = document.createElement("button");
                addBtn.setAttribute("type", "button");
                addBtn.classList.add("btn", "btn-primary");
                addBtn.textContent = "Add to Cart";
                addBtn.addEventListener("click", function () {
                    addToCart(p.id);
                });

                const viewBtn = document.createElement("button");
                viewBtn.setAttribute("type", "button");
                viewBtn.classList.add("btn", "btn-gold");
                viewBtn.textContent = "Quick View";
                viewBtn.addEventListener("click", function () {
                    openProductModal(p);
                });

                btnRow.appendChild(addBtn);
                btnRow.appendChild(viewBtn);

                card.appendChild(img);
                card.appendChild(title);
                card.appendChild(price);
                card.appendChild(rating);
                card.appendChild(btnRow);

                shopGrid.appendChild(card);
            }
        }

        function addToCart(productId) {
            for (let i = 0; i < cart.length; i++) {
                if (cart[i].id === productId) {
                    cart[i].qty++;
                    renderCart();
                    return;
                }
            }
            for (let i = 0; i < products.length; i++) {
                if (products[i].id === productId) {
                    cart.push({
                        id: products[i].id,
                        name: products[i].name,
                        price: products[i].price,
                        qty: 1
                    });
                    break;
                }
            }
            renderCart();
        }

        function updateQty(productId, change) {
            for (let i = 0; i < cart.length; i++) {
                if (cart[i].id === productId) {
                    cart[i].qty += change;
                    if (cart[i].qty <= 0) {
                        cart.splice(i, 1);
                    }
                    break;
                }
            }
            renderCart();
        }

        function renderCart() {
            cartListEl.textContent = "";
            let total = 0;
            let totalItems = 0;

            if (cart.length === 0) {
                const emptyText = document.createElement("p");
                emptyText.textContent = "Your cart is empty. Click \"Add to Cart\" on any product above.";
                cartListEl.appendChild(emptyText);
                cartTotalEl.textContent = "0";
                navCartCount.textContent = "0";
                return;
            }

            for (let i = 0; i < cart.length; i++) {
                const item = cart[i];
                total += item.price * item.qty;
                totalItems += item.qty;

                const row = document.createElement("div");
                row.classList.add("cart-row");

                const info = document.createElement("span");
                info.textContent = `${item.name} (Rs. ${item.price})`;

                const controls = document.createElement("div");
                controls.classList.add("cart-qty-btns");

                const minusBtn = document.createElement("button");
                minusBtn.setAttribute("type", "button");
                minusBtn.classList.add("small-btn");
                minusBtn.textContent = "-";
                minusBtn.addEventListener("click", function () {
                    updateQty(item.id, -1);
                });

                const qtySpan = document.createElement("span");
                qtySpan.textContent = item.qty;

                const plusBtn = document.createElement("button");
                plusBtn.setAttribute("type", "button");
                plusBtn.classList.add("small-btn");
                plusBtn.textContent = "+";
                plusBtn.addEventListener("click", function () {
                    updateQty(item.id, 1);
                });

                controls.appendChild(minusBtn);
                controls.appendChild(qtySpan);
                controls.appendChild(plusBtn);

                row.appendChild(info);
                row.appendChild(controls);
                cartListEl.appendChild(row);
            }

            cartTotalEl.textContent = total;
            navCartCount.textContent = totalItems;
        }

        function openProductModal(p) {
            activeModalProductId = p.id;
            modalImg.setAttribute("src", p.image);
            modalImg.setAttribute("alt", p.name);
            modalTitle.textContent = p.name;
            modalPrice.textContent = `Rs. ${p.price}`;
            modalDesc.textContent = p.desc;
            modalMaterial.textContent = p.material;
            modalSize.textContent = p.size;
            modalCare.textContent = p.care;
            modalEl.classList.remove("hidden");
        }

        if (closeModalBtn) {
            closeModalBtn.addEventListener("click", function () {
                modalEl.classList.add("hidden");
            });
        }

        if (modalAddBtn) {
            modalAddBtn.addEventListener("click", function () {
                if (activeModalProductId !== null) {
                    addToCart(activeModalProductId);
                    modalEl.classList.add("hidden");
                }
            });
        }

        const filterBtns = document.querySelectorAll(".filter-btn");
        for (let i = 0; i < filterBtns.length; i++) {
            filterBtns[i].addEventListener("click", function () {
                for (let j = 0; j < filterBtns.length; j++) {
                    filterBtns[j].classList.remove("active");
                }
                this.classList.add("active");
                currentCategory = this.getAttribute("data-category");
                renderProducts();
            });
        }

        const sortRadios = document.querySelectorAll("input[name='sort-order']");
        for (let i = 0; i < sortRadios.length; i++) {
            sortRadios[i].addEventListener("click", function () {
                currentSort = this.value;
                renderProducts();
            });
        }

        const searchInput = document.getElementById("shop-search");
        if (searchInput) {
            searchInput.addEventListener("keydown", function () {
                setTimeout(function () {
                    currentSearch = searchInput.value.trim();
                    renderProducts();
                }, 50);
            });
        }

        const placeOrderBtn = document.getElementById("place-order-btn");
        const checkoutMsg = document.getElementById("checkout-msg");

        if (placeOrderBtn && checkoutMsg) {
            placeOrderBtn.addEventListener("click", function () {
                const name = document.getElementById("checkout-name").value.trim();
                const phone = document.getElementById("checkout-phone").value.trim();
                const address = document.getElementById("checkout-address").value.trim();

                if (cart.length === 0) {
                    checkoutMsg.textContent = "Please add at least one product to your cart first.";
                } else if (name === "" || phone.length < 10 || address === "") {
                    checkoutMsg.textContent = "Please fill in your name, 10-digit phone number, and delivery address.";
                } else {
                    checkoutMsg.textContent = `Thank you, ${name}! Your order of Rs. ${cartTotalEl.textContent} is confirmed. We will contact you on ${phone}.`;
                    cart = [];
                    renderCart();
                }
            });
        }

        renderProducts();
    }

    // 4. Workshops Page: Booking Confirmation Popup
    const wsBookBtn = document.getElementById("ws-book-btn");
    const bookingModal = document.getElementById("booking-modal");
    const bookingConfirmText = document.getElementById("booking-confirm-text");
    const closeBookingModal = document.getElementById("close-booking-modal");

    if (wsBookBtn && bookingModal) {
        wsBookBtn.addEventListener("click", function () {
            const name = document.getElementById("ws-name").value.trim();
            const phone = document.getElementById("ws-phone").value.trim();
            const date = document.getElementById("ws-date").value.trim();
            const selectedPlan = document.querySelector("input[name='ws-plan']:checked");

            if (name === "" || phone.length < 10 || date === "") {
                bookingConfirmText.textContent = "Please enter your name, 10-digit phone number, and preferred date.";
                bookingModal.classList.remove("hidden");
                return;
            }

            bookingConfirmText.textContent = `Thank you, ${name}! Your seat for the ${selectedPlan.value} on ${date} is reserved. We will message you on ${phone}.`;
            bookingModal.classList.remove("hidden");
        });

        closeBookingModal.addEventListener("click", function () {
            bookingModal.classList.add("hidden");
        });
    }

    // 5. Custom Orders Page: Inquiry Validation
    const coSubmitBtn = document.getElementById("co-submit-btn");
    const coFeedback = document.getElementById("co-feedback");

    if (coSubmitBtn && coFeedback) {
        coSubmitBtn.addEventListener("click", function () {
            const name = document.getElementById("co-name").value.trim();
            const qty = document.getElementById("co-qty").value.trim();
            const msg = document.getElementById("co-msg").value.trim();

            if (name === "" || qty === "" || msg === "") {
                coFeedback.textContent = "Please fill in your name, quantity, and requirements.";
            } else {
                coFeedback.textContent = `Thank you, ${name}! Your bulk inquiry for ${qty} pieces has been received. Our Jaipur team will contact you within 24 hours.`;
            }
        });
    }

    // 6. Contact Page: Form Validation
    const contactSubmitBtn = document.getElementById("contact-submit-btn");
    const contactFeedback = document.getElementById("contact-feedback");

    if (contactSubmitBtn && contactFeedback) {
        contactSubmitBtn.addEventListener("click", function () {
            const name = document.getElementById("contact-name").value.trim();
            const email = document.getElementById("contact-email").value.trim();
            const phone = document.getElementById("contact-phone").value.trim();
            const msg = document.getElementById("contact-msg").value.trim();

            if (name === "" || email.indexOf("@") === -1 || phone.length < 10 || msg === "") {
                contactFeedback.textContent = "Please fill in all fields with a valid email and 10-digit phone number.";
            } else {
                contactFeedback.textContent = `Thank you, ${name}! Your message has been sent. We will reply shortly.`;
            }
        });
    }
});
