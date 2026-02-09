import { ProductDatabase } from "./database/productDatabase.js";
import { HeaderView } from "./views/headerView.js";
import { ProductCategoryView } from "./views/productsCategoryView.js";
import { CartView } from "./views/cartView.js";
import { Cart } from "./cart.js";

export class Main {
    constructor(container = document.getElementById('app')) {
        this.container = container || document.body;
        this.categories = [];
        this.header = null;
        this.categoryView = null;
        this.cart = new Cart();
    }

    async init() {
        this.categories = await ProductDatabase.getData();
        this.header = new HeaderView(this.categories, (name) => this.onCategorySelected(name), this.cart, () => this.showCart());
        this.header.render(document.body);
        await this.showHome();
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
        const cartView = new CartView(this.cart, this.container, () => this.showHome());
        cartView.render();
    }
}

const app = new Main(document.getElementById('app'));
app.init(); 