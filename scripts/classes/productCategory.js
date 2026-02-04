import { Product } from "./product.js";

export class ProductCategory {
    constructor(name, products = []) {
        this.name = name;
        this.products = products;
    }

    add(name) {
        this.products.push(new Product(name));
    }

    remove(name) {
        this.products = this.products.filter(p => p.name !== name);
    }

    getFeaturedProducts() {
        return this.products.filter(p => !!p.destacado);
    }

    render(parent = document.getElementById('app')) {
        if (!parent) parent = document.body;

        const section = document.createElement('section');
        const h2 = document.createElement('h2');
        h2.textContent = this.name;
        section.appendChild(h2);

        const ul = document.createElement('ul');
        this.products.forEach(p => {
            const li = document.createElement('li');
            const price = typeof p.price === 'number' ? p.price.toFixed(2) : (p.price || 0);
            li.textContent = `${p.name} — $${price}`;
            ul.appendChild(li);
        });

        section.appendChild(ul);
        parent.appendChild(section);
    }
} 