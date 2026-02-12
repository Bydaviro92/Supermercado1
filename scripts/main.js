import { ProductDatabase } from "./database/productDatabase.js";
import { HeaderView } from "./views/headerView.js";
import { ProductCategoryView } from "./views/productsCategoryView.js";
import { CartView } from "./views/cartView.js";
import { Cart } from "./cart.js";
import { Order } from "./classes/order.js";
import { OrderView } from "./views/orderView.js";

export class Main {
    constructor(container = document.getElementById('app')) {
        this.container = container || document.body;
        this.categories = [];
        this.header = null;
        this.categoryView = null;
        this.cart = new Cart();
        this.orders = [];
    }

    async init() {
        this.categories = await ProductDatabase.getData();
        this.header = new HeaderView(this.categories, (name) => this.onCategorySelected(name), this.cart, () => this.showCart(), () => this.showOrders());
        this.header.render(document.body);
        await this.showHome();
    }

    showOrders() {
        const view = new OrderView(this.orders, this.container, () => this.showHome());
        view.render();
    }

    async showHome() {
        const home = await ProductDatabase.getFeaturedCategory();
        this.renderCategory(home);
    }

    renderCategory(cat) {
        this.categoryView = new ProductCategoryView(cat, this.container, this.cart);
        this.categoryView.render();
    }

    onCategorySelected(name) {
        if (name === 'Home') {
            this.showHome();
            return;
        }
        const cat = this.categories.find(c => c.name === name);
        if (cat) this.renderCategory(cat);
        else {
            this.container.innerHTML = '';
            const p = document.createElement('p');
            p.textContent = 'Categoría no encontrada';
            this.container.appendChild(p);
        }
    }

    showCart() {
        const cartView = new CartView(this.cart, this.container, () => this.showHome(), (cart) => {
            // Crear nuevo pedido desde la cesta al proceder al pago
            const id = 'ORD-' + String(Date.now()).slice(-6);
            const order = Order.fromCart(id, cart);
            // Forzar estado pendiente y asegurar createdAt es Date
            order.status = 'pending';
            order.createdAt = order.createdAt instanceof Date ? order.createdAt : new Date(order.createdAt);
            this.orders.push(order);
            // Vaciar cesta
            cart.clear();
            // Mostrar la vista de pedidos
            this.showOrders();
        });
        cartView.render();
    }
}

const app = new Main(document.getElementById('app'));
// Crear algunos pedidos de ejemplo para demo
app.orders.push(new Order('ORD-001', [
    { product: { name: 'Manzana', price: 0.5 }, qty: 4 },
    { product: { name: 'Pan', price: 1.2 }, qty: 2 }
], 'paid', new Date()));
app.orders.push(new Order('ORD-002', [
    { product: { name: 'Leche', price: 0.9 }, qty: 3 }
], 'pending', new Date()));

app.init();