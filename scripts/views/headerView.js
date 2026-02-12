export class HeaderView {
    constructor(categories = [], onSelect = () => {}, cart = null, onViewCart = () => {}, onViewOrders = () => {}) {
        this.categories = categories;
        this.onSelect = onSelect;
        this.cart = cart;
        this.onViewCart = onViewCart;
        this.onViewOrders = onViewOrders;
        this.element = null;
        this._dropdownOpen = false;
        this._onDocClick = this._onDocClick.bind(this);
    }

    render(container = document.body) {
        let header = container.querySelector('header');
        if (!header) {
            header = document.createElement('header');
            container.prepend(header);
        }

        header.innerHTML = '';

        const h1 = document.createElement('h1');
        h1.textContent = "Daviro's Market";
        header.appendChild(h1);

        const nav = document.createElement('nav');
        nav.className = 'category-nav';

        const ul = document.createElement('ul');
        // Home first
        const names = ['Home', ...this.categories.map(c => c.name)];

        names.forEach(name => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.textContent = name;
            btn.dataset.category = name;
            btn.addEventListener('click', () => this.onSelect(name));
            li.appendChild(btn);
            ul.appendChild(li);
        });

        nav.appendChild(ul);
        header.appendChild(nav);

        // Cart button + dropdown
        const cartWrap = document.createElement('div');
        cartWrap.className = 'cart-wrap';

        // Orders button
        const ordersBtn = document.createElement('button');
        ordersBtn.type = 'button';
        ordersBtn.className = 'orders-btn';
        ordersBtn.textContent = 'Pedidos';
        ordersBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.onViewOrders();
        });
        cartWrap.appendChild(ordersBtn);

        const cartBtn = document.createElement('button');
        cartBtn.type = 'button';
        cartBtn.className = 'cart-btn';
        cartBtn.innerHTML = '🛒 <span class="cart-count">0</span>';
        cartBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (this._dropdownOpen) {
                this.closeDropdown();
            } else {
                this.onViewCart();
            }
        });
        cartWrap.appendChild(cartBtn);

        const dropdown = document.createElement('div');
        dropdown.className = 'cart-dropdown';
        dropdown.innerHTML = '<p class="empty">La cesta está vacía</p>';
        cartWrap.appendChild(dropdown);

        header.appendChild(cartWrap);
        this.element = header;

        if (this.cart) {
            this._updateCount();
            this.cart.addEventListener('change', () => {
                this._updateCount();
                this._renderDropdown();
            });
            this._renderDropdown();
        }
    }

    _updateCount() {
        const countSpan = this.element.querySelector('.cart-count');
        if (!countSpan) return;
        countSpan.textContent = String(this.cart ? this.cart.getCount() : 0);
    }

    _renderDropdown() {
        const dropdown = this.element.querySelector('.cart-dropdown');
        if (!dropdown) return;
        dropdown.innerHTML = '';
        const items = this.cart.getItems();
        if (!items || items.length === 0) {
            dropdown.innerHTML = '<p class="empty">La cesta está vacía</p>';
            return;
        }
        const ul = document.createElement('ul');
        ul.className = 'cart-items';
        items.forEach(it => {
            const li = document.createElement('li');
            li.innerHTML = `<span class="name">${it.product.name} x${it.qty}</span><span class="price">$${(it.product.price*it.qty).toFixed(2)}</span>`;
            const removeBtn = document.createElement('button');
            removeBtn.className = 'remove';
            removeBtn.type = 'button';
            removeBtn.textContent = '×';
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.cart.remove(it.product.name);
                if (this.cart.getCount() === 0) this.closeDropdown();
            });
            li.appendChild(removeBtn);
            ul.appendChild(li);
        });
        dropdown.appendChild(ul);
        const total = document.createElement('div');
        total.className = 'cart-total';
        total.innerHTML = `<strong>Total:</strong> $${this.cart.getTotal().toFixed(2)}`;
        dropdown.appendChild(total);
        const checkout = document.createElement('div');
        checkout.className = 'cart-actions';
        const clearBtn = document.createElement('button');
        clearBtn.type = 'button';
        clearBtn.textContent = 'Vaciar cesta';
        clearBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.cart.clear();
            this.closeDropdown();
        });
        checkout.appendChild(clearBtn);
        dropdown.appendChild(checkout);
    }

    toggleDropdown() {
        this._dropdownOpen = !this._dropdownOpen;
        const dropdown = this.element.querySelector('.cart-dropdown');
        if (this._dropdownOpen) {
            dropdown.classList.add('open');
            document.addEventListener('click', this._onDocClick);
        } else {
            dropdown.classList.remove('open');
            document.removeEventListener('click', this._onDocClick);
        }
    }

    closeDropdown() {
        this._dropdownOpen = false;
        const dropdown = this.element.querySelector('.cart-dropdown');
        if (dropdown) dropdown.classList.remove('open');
        document.removeEventListener('click', this._onDocClick);
    }

    _onDocClick(e) {
        if (!this.element.contains(e.target)) this.closeDropdown();
    }
}