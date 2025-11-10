// Funcționalitate pentru magazinul online de ciuperci

document.addEventListener("DOMContentLoaded", function() {
    // Obiecte pentru stocarea produselor și a coșului
    let cart = {
        items: [],
        total: 0
    };

    // Adaugă event listeners pentru butoanele "Adaugă în coș" (folosim clasa explicită)
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('.product-name, h3').textContent.trim();
            // parse price robust: extrage cifre și virgulă/ punct, apoi parseFloat
            const priceText = (productCard.querySelector('.product-price strong') || productCard.querySelector('strong')).textContent || '';
            const priceNumeric = priceText.replace(/[^\d,.\-]/g, '').replace(',', '.');
            const productPrice = parseFloat(priceNumeric) || 0;
            const qtyInput = productCard.querySelector('input[type="number"]');
            const quantity = qtyInput ? parseFloat(qtyInput.value) || 0 : 0;
            
            if (quantity <= 0 || isNaN(quantity)) {
                showNotification('Te rog selectează o cantitate validă (>0).');
                return;
            }
            addToCart(productName, productPrice, quantity);
            updateCartDisplay();
        });
    });

    // Funcție pentru adăugarea produselor în coș
    function addToCart(name, price, quantity) {
        // Verifică dacă produsul există deja în coș
        const existingItem = cart.items.find(item => item.name === name);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                name: name,
                price: price,
                quantity: quantity
            });
        }
        
        // Recalculează totalul
        calculateTotal();
        
        // Arată notificare
        showNotification(`${quantity} kg de ${name} adăugate în coș`);
    }

    // Calculează totalul coșului
    function calculateTotal() {
        cart.total = cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }

    // Actualizează afișarea coșului
    function updateCartDisplay() {
        // containerul din index.html are id="cart-container"
        let cartContainer = document.querySelector('#cart-container');
        // fallback: încearcă să găsească un container în zona magazin
        if (!cartContainer) {
            cartContainer = document.querySelector('.cart-container') || document.createElement('div');
            cartContainer.id = cartContainer.id || 'cart-container';
        }
         
     const css = getComputedStyle(document.body);
    const primary = css.getPropertyValue('--color-primary').trim();
    const secondary = css.getPropertyValue('--color-secondary').trim();
    const border = css.getPropertyValue('--border').trim();

        if (cart.items.length === 0) {
            cartContainer.innerHTML = `
                <h3>Coșul tău</h3>
                <p>Nu ai niciun produs în coș.</p>
                <button class="btn-primary" style="width: auto; padding: 12px 24px; margin-top: 10px;">Finalizează comanda</button>
            `;
        } else {
            let cartHTML = `<h3>Coșul tău</h3><ul style="list-style: none; padding: 0;">`;
            
            cart.items.forEach(item => {
                cartHTML += `
                    <li style="display: flex; justify-content: space-between; margin-bottom: 10px; padding-bottom: 10px; border-bottom: 1px solid ${border};">
                        <span>${item.name} (${item.quantity} kg)</span>
                        <span>${(item.price * item.quantity).toFixed(2)} lei</span>
                    </li>
                `;
            });
            
            cartHTML += `</ul>`;
            cartHTML += `<p style="font-weight: bold; text-align: right; margin-top: 15px; font-size: 1.1em;">Total: ${cart.total.toFixed(2)} lei</p>`;
            cartHTML += `<button class="btn-primary" style="width: auto; padding: 12px 24px; margin-top: 10px;">Finalizează comanda</button>`;
            
            cartContainer.innerHTML = cartHTML;
            
            // Adăugăm listener pentru butonul de finalizare comandă
            const checkoutButton = cartContainer.querySelector('button');
            checkoutButton.addEventListener('click', function() {
                checkout();
            });
        }
    }

    // Funcție pentru finalizarea comenzii
    function checkout() {
        alert(`Mulțumim pentru comandă! Ai comandat produse în valoare de ${cart.total.toFixed(2)} lei.`);
        cart.items = [];
        cart.total = 0;
        updateCartDisplay();
    }

    // Funcție pentru afișarea notificărilor
    function showNotification(message) {
        // Creează elementul de notificare dacă nu există
        let notification = document.getElementById('notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'notification';
            notification.style.position = 'fixed';
            notification.style.bottom = '20px';
            notification.style.right = '20px';
            const css2 = getComputedStyle(document.body);
            notification.style.backgroundColor = css2.getPropertyValue('--color-primary').trim() || 'var(--color-primary)';
            notification.style.color = 'white';
            notification.style.padding = '12px 24px';
            notification.style.borderRadius = '4px';
            notification.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
            notification.style.zIndex = '1000';
            notification.style.opacity = '0';
            notification.style.transition = 'opacity 0.3s ease';
            document.body.appendChild(notification);
        }
        
        // Actualizează mesajul și afișează notificarea
        notification.textContent = message;
        notification.style.opacity = '1';
        
        // Ascunde notificarea după 3 secunde
        setTimeout(() => {
            notification.style.opacity = '0';
        }, 3000);
    }

    // Efect hover pentru cardurile de produse
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 8px 16px rgba(0,0,0,0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        });
    });
    // afișare inițială coș
    updateCartDisplay();
 });
