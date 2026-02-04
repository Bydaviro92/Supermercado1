export class Cart extends EventTarget {
    constructor() {
        super();
        this.items = [];
        this._load();
    }

    add(product) {
        const existing = this.items.find(i => i.product.name === product.name);
        if (existing) existing.qty += 1;
        else this.items.push({ product: { ...product }, qty: 1 });
        this._save();
        this.dispatchEvent(new CustomEvent('change', { detail: this }));
    }

    remove(productName) {
        this.items = this.items.filter(i => i.product.name !== productName);
        this._save();
        this.dispatchEvent(new CustomEvent('change', { detail: this }));
    }

    clear() {
        this.items = [];
        this._save();
        this.dispatchEvent(new CustomEvent('change', { detail: this }));
    }

    getItems() {
        return this.items;
    }

    getCount() {
        return this.items.reduce((s, i) => s + i.qty, 0);
    }

    getTotal() {
        return this.items.reduce((s, i) => s + (Number(i.product.price) || 0) * i.qty, 0);
    }

    _save() {
        try {
            localStorage.setItem('cart', JSON.stringify(this.items));
        } catch (e) {
            // ignore localStorage errors
        }
    }

    _load() {
        try {
            const raw = localStorage.getItem('cart');
            if (raw) this.items = JSON.parse(raw);
        } catch (e) {
            this.items = [];
        }
    }
}