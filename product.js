 // Mobile menu toggle
        const mobileMenu = document.getElementById('mobile-menu');
        const navList = document.querySelector('.navbar ul');
        const actions = document.querySelector('.navbar .actions');

        mobileMenu.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            navList.classList.toggle('active');
            actions.classList.toggle('active');
        });
        
        // Cart functionality
        let cart = [];
        let cartTotal = 0;
        
        function toggleCartSidebar() {
            const cartSidebar = document.getElementById('cart-sidebar');
            const overlay = document.getElementById('overlay');
            
            cartSidebar.classList.toggle('active');
            overlay.classList.toggle('active');
        }
        
        // Product filter functionality
        function filterProducts(category) {
            const buttons = document.querySelectorAll('.category-btn');
            const cards = document.querySelectorAll('.product-card');
            
            // Update active button
            buttons.forEach(btn => {
                btn.classList.remove('active');
                if (btn.textContent.toLowerCase().includes(category) || (category === 'all' && btn.textContent === 'All Products')) {
                    btn.classList.add('active');
                }
            });
            
            // Show/hide cards based on category
            cards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        }
        
        // Product details data
        const productDetails = {
            'Rainwater Tank': {
                description: 'Our premium rainwater tanks are designed for maximum durability and efficiency. Made from food-grade polyethylene with UV stabilization, these tanks are perfect for storing harvested rainwater for various uses.',
                features: ['Capacity options from 1000L to 5000L', '10-year manufacturer warranty', 'UV stabilized for outdoor use', 'Food-grade material safe for drinking water', 'Easy installation with standard fittings'],
                image: './images/watertank.jpg'
            },
            'Filtration System': {
                description: 'Advanced multi-stage filtration system that removes sediment, chemicals, and biological contaminants from rainwater. Perfect for ensuring clean, safe water for household use.',
                features: ['5-stage filtration process', 'Removes 99.9% of contaminants', 'Easy cartridge replacement', 'Compact design', 'Suitable for whole-house filtration'],
                image: './images/images (6).jpg'
            },
            'Pump System': {
                description: 'High-efficiency water pump system designed for rainwater applications. Features automatic pressure control and energy-saving technology.',
                features: ['Energy-efficient motor', 'Automatic pressure control', 'Quiet operation', 'Corrosion-resistant materials', 'Easy maintenance'],
                image: './images/roof2.jpg'
            },
            'Gutter System': {
                description: 'Premium seamless gutter system designed for maximum rainwater collection efficiency. Made from durable materials that resist rust and corrosion.',
                features: ['Seamless design prevents leaks', 'Available in various colors', 'High-capacity water flow', 'Easy to clean', 'Long-lasting durability'],
                image: './images/gutter.jpg'
            },
            'Rainwater Diverter': {
                description: 'Smart rainwater diverter that automatically channels rainwater into storage tanks while diverting the initial contaminated water away.',
                features: ['Automatic operation', 'Debris filtration', 'Easy installation', 'Compatible with most downspouts', 'Improves water quality'],
                image: './images/rainwater-diverter.jpg'
            },
            'Water Quality Testing Kit': {
                description: 'Comprehensive water testing kit that allows you to monitor the quality of your harvested rainwater. Tests for multiple parameters.',
                features: ['Tests for 15 different parameters', 'Digital display for easy reading', 'Portable and easy to use', 'Includes all necessary reagents', 'Provides results in minutes'],
                image: './images/Lovi-Water-Quality-Test-Kit.jpg'
            },
            'Homestream System': {
                description: 'Complete home rainwater management system that integrates collection, filtration, and distribution in one compact unit.',
                features: ['All-in-one integrated system', 'Smart controls and monitoring', 'Compact design', 'Easy installation', 'Suitable for most homes'],
                image: './images/homestream.jpg'
            },
            'Rain Barrels': {
                description: 'Compact rainwater storage barrels perfect for small spaces. Includes overflow protection and mosquito-proof design.',
                features: ['Space-saving design', 'Overflow protection', 'Mosquito-proof screen', 'Multiple connection points', 'Durable construction'],
                image: './images/rainbrrels.jpg'
            },
            'Solar-Powered Water Pump': {
                description: 'Environmentally friendly water pump powered by solar energy. Perfect for off-grid applications and reducing electricity costs.',
                features: ['Zero electricity costs', 'Solar powered operation', 'Weather resistant design', 'Low maintenance', 'Reliable performance'],
                image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            },
            'First Flush Diverter': {
                description: 'Essential accessory that diverts the first flush of rainwater away from your storage tank, improving water quality.',
                features: ['Improves water quality', 'Automatic operation', 'Easy installation', 'Low maintenance', 'Compatible with most systems'],
                image: 'https://images.unsplash.com/photo-1593538312308-d4c29d8dc7f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            },
            'Leaf Guard System': {
                description: 'Innovative gutter protection system that prevents leaves and debris from clogging your gutters while maintaining water flow.',
                features: ['Self-cleaning design', 'Prevents clogs', 'Maintains water flow', 'Fits most gutter types', 'Durable construction'],
                image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            },
            'Water Level Indicator': {
                description: 'Wireless water level monitoring system that lets you check your tank levels from anywhere using your smartphone.',
                features: ['Wireless monitoring', 'Mobile app integration', 'Real-time alerts', 'Easy installation', 'Battery powered'],
                image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            },
            'Pressure Tank': {
                description: 'High-quality pressure tank that maintains consistent water pressure throughout your rainwater system.',
                features: ['Maintains consistent pressure', 'Reduces pump cycling', 'Durable construction', 'Easy installation', 'Multiple sizes available'],
                image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            },
            'UV Sterilizer': {
                description: 'Advanced UV sterilization system that eliminates bacteria and viruses from your rainwater without using chemicals.',
                features: ['Chemical-free sterilization', 'Eliminates 99.9% of pathogens', 'Low maintenance', 'Energy efficient', 'Easy installation'],
                image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            },
            'Backflow Preventer': {
                description: 'Essential safety device that prevents contaminated water from flowing back into your clean water supply.',
                features: ['Prevents contamination', 'Code compliant', 'Easy installation', 'Durable construction', 'Low maintenance'],
                image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            },
            'Smart Water Meter': {
                description: 'Intelligent water meter that tracks usage, detects leaks, and provides detailed analytics through a mobile app.',
                features: ['Real-time usage tracking', 'Leak detection alerts', 'Mobile app integration', 'Usage analytics', 'Easy installation'],
                image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
            }
        };
        
        function addToCart(productName, price) {
            // Check if product already exists in cart
            const existingProduct = cart.find(item => item.name === productName);
            
            if (existingProduct) {
                existingProduct.quantity += 1;
            } else {
                cart.push({
                    name: productName,
                    price: price,
                    quantity: 1
                });
            }
            
            updateCart();
            showNotification(`${productName} added to cart!`, 'success');
        }
        
        function updateCart() {
            const cartItems = document.getElementById('cart-items');
            const cartCount = document.getElementById('cart-count');
            const cartTotalElement = document.getElementById('cart-total');
            
            // Clear cart items
            cartItems.innerHTML = '';
            
            // Update cart total and count
            cartTotal = 0;
            let itemCount = 0;
            
            if (cart.length === 0) {
                cartItems.innerHTML = '<p class="empty-cart-message">Your cart is empty</p>';
            } else {
                // Add each item to cart
                cart.forEach((item, index) => {
                    const itemTotal = item.price * item.quantity;
                    cartTotal += itemTotal;
                    itemCount += item.quantity;
                    
                    const cartItem = document.createElement('div');
                    cartItem.className = 'cart-item';
                    cartItem.innerHTML = `
                        <div class="cart-item-image">
                            <img src="${productDetails[item.name].image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn" onclick="decreaseQuantity(${index})">-</button>
                                <span class="quantity-value">${item.quantity}</span>
                                <button class="quantity-btn" onclick="increaseQuantity(${index})">+</button>
                                <button class="remove-item" onclick="removeFromCart(${index})">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;
                    cartItems.appendChild(cartItem);
                });
            }
            
            // Update cart count and total
            cartCount.textContent = itemCount;
            cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
        }
        
        function increaseQuantity(index) {
            cart[index].quantity += 1;
            updateCart();
        }
        
        function decreaseQuantity(index) {
            if (cart[index].quantity > 1) {
                cart[index].quantity -= 1;
                updateCart();
            }
        }
        
        function removeFromCart(index) {
            const productName = cart[index].name;
            cart.splice(index, 1);
            updateCart();
            showNotification(`${productName} removed from cart`, 'info');
        }
        
        function checkout() {
            if (cart.length === 0) {
                showNotification('Your cart is empty', 'info');
                return;
            }
            
            // In a real application, this would process the payment
            showNotification('Order placed successfully! Thank you for your purchase.', 'success');
            cart = [];
            updateCart();
            toggleCartSidebar();
        }
        
        function showProductDetails(productName) {
            const modal = document.getElementById('productModal');
            const modalContent = document.getElementById('productModalContent');
            const product = productDetails[productName];
            
            if (product) {
                modalContent.innerHTML = `
                    <img src="${product.image}" alt="${productName}" class="modal-image">
                    <div class="modal-info">
                        <h2 class="modal-title">${productName}</h2>
                        <div class="modal-price">$${cart.find(item => item.name === productName)?.price || '0.00'}</div>
                        <p class="modal-description">${product.description}</p>
                        <div class="modal-features">
                            <h4>Key Features:</h4>
                            <ul>
                                ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="modal-actions">
                            <button class="modal-add-to-cart" onclick="addToCart('${productName}', ${cart.find(item => item.name === productName)?.price || '0'}); closeProductModal();">Add to Cart</button>
                            <button class="modal-close" onclick="closeProductModal()">Close</button>
                        </div>
                    </div>
                `;
                modal.style.display = 'block';
            }
        }
        
        function closeProductModal() {
            document.getElementById('productModal').style.display = 'none';
        }
        
        // Newsletter subscription
        function subscribeNewsletter(event) {
            event.preventDefault();
            const email = event.target.querySelector('input[type="email"]').value;
            showNotification(`Thank you for subscribing with ${email}! You'll receive our newsletter soon.`, 'success');
            event.target.reset();
        }
        
        // Notification function
        function showNotification(message, type = 'info') {
            const notification = document.getElementById('notification');
            const notificationMessage = document.getElementById('notificationMessage');
            notificationMessage.textContent = message;
            notification.className = 'notification ' + type;
            notification.classList.add('show');

            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('productModal');
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        }