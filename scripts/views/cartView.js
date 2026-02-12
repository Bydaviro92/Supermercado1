export class CartView {
    constructor(cart = null, container = null, onBack = () => {}, onCheckout = () => {}) {
        this.cart = cart;
        this.container = container || document.getElementById('app');
        this.onBack = onBack;
        this.onCheckout = onCheckout;
    }

    clear() {
        if (this.container) this.container.innerHTML = '';
    }

    render() {
        this.clear();

        const section = document.createElement('section');
        section.className = 'cart-view';

        const header = document.createElement('div');
        header.className = 'cart-header';
        const h2 = document.createElement('h2');
        h2.textContent = 'Tu Cesta de Compra';
        header.appendChild(h2);

        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'back-btn';
        backBtn.textContent = '← Volver';
        backBtn.addEventListener('click', () => this.onBack());
        header.appendChild(backBtn);
        
        section.appendChild(header);

        const items = this.cart ? this.cart.getItems() : [];

        if (!items || items.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-cart';
            empty.innerHTML = '<p>Tu cesta está vacía</p>';
            section.appendChild(empty);
        } else {
            const table = document.createElement('table');
            table.className = 'cart-table';

            const thead = document.createElement('thead');
            thead.innerHTML = `
                <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                    <th>Acciones</th>
                </tr>
            `;
            table.appendChild(thead);

            const tbody = document.createElement('tbody');
            items.forEach(item => {
                const tr = document.createElement('tr');
                const subtotal = (Number(item.product.price) || 0) * item.qty;
                
                tr.innerHTML = `
                    <td>${item.product.name}</td>
                    <td>$${(Number(item.product.price) || 0).toFixed(2)}</td>
                    <td>
                        <div class="qty-controls">
                            <button class="qty-btn qty-minus" type="button">-</button>
                            <span class="qty-value">${item.qty}</span>
                            <button class="qty-btn qty-plus" type="button">+</button>
                        </div>
                    </td>
                    <td>$${subtotal.toFixed(2)}</td>
                    <td>
                        <button class="remove-btn" type="button">Quitar</button>
                    </td>
                `;

                const minusBtn = tr.querySelector('.qty-minus');
                const plusBtn = tr.querySelector('.qty-plus');
                const removeBtn = tr.querySelector('.remove-btn');

                minusBtn.addEventListener('click', () => {
                    if (item.qty > 1) {
                        item.qty -= 1;
                        this.cart._save();
                        this.cart.dispatchEvent(new CustomEvent('change', { detail: this.cart }));
                        this.render();
                    }
                });

                plusBtn.addEventListener('click', () => {
                    item.qty += 1;
                    this.cart._save();
                    this.cart.dispatchEvent(new CustomEvent('change', { detail: this.cart }));
                    this.render();
                });

                removeBtn.addEventListener('click', () => {
                    this.cart.remove(item.product.name);
                    this.render();
                });

                tbody.appendChild(tr);
            });
            table.appendChild(tbody);
            section.appendChild(table);

            const summary = document.createElement('div');
            summary.className = 'cart-summary';
            const total = this.cart.getTotal();
            summary.innerHTML = `
                <div class="summary-row">
                    <strong>Total:</strong>
                    <span class="total-price">$${total.toFixed(2)}</span>
                </div>
            `;

            const actions = document.createElement('div');
            actions.className = 'cart-actions-main';

            const clearBtn = document.createElement('button');
            clearBtn.type = 'button';
            clearBtn.className = 'clear-btn';
            clearBtn.textContent = 'Vaciar cesta';
            clearBtn.addEventListener('click', () => {
                if (confirm('¿Estás seguro de que quieres vaciar la cesta?')) {
                    this.cart.clear();
                    this.render();
                }
            });

            const checkoutBtn = document.createElement('button');
            checkoutBtn.type = 'button';
            checkoutBtn.className = 'checkout-btn';
            checkoutBtn.textContent = 'Proceder al pago';
            checkoutBtn.addEventListener('click', () => {
                // Llamar al callback de pago (la app decide cómo crear y almacenar el pedido)
                try {
                    this.onCheckout(this.cart);
                } catch (e) {
                    console.error('onCheckout error', e);
                }
                // Re-render para reflejar cambios (por ejemplo, si la app vació la cesta)
                this.render();
            });

            actions.appendChild(clearBtn);
            actions.appendChild(checkoutBtn);

            summary.appendChild(actions);
            section.appendChild(summary);
        }

        this.container.innerHTML = '';
        this.container.appendChild(section);
    }
}
