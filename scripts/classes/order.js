export class Order {
    /**
     * @param {string} id
     * @param {Array<{product: Object, qty: number}>} items
     * @param {string} status
     * @param {Date|string} createdAt
     */
    constructor(id, items = [], status = 'pending', createdAt = new Date()) {
        this.id = id;
        this.items = Array.isArray(items) ? items : [];
        this.status = status; // e.g. 'pending', 'paid', 'shipped', 'cancelled'
        // Always store createdAt as a Date instance
        this.createdAt = createdAt instanceof Date ? createdAt : new Date(createdAt);
    }

    getTotal() {
        return this.items.reduce((sum, it) => {
            const price = Number(it.product?.price) || 0;
            const qty = Number(it.qty) || 0;
            return sum + price * qty;
        }, 0);
    }

    addItem(product, qty = 1) {
        const existing = this.items.find(i => i.product.name === product.name);
        if (existing) existing.qty += qty;
        else this.items.push({ product, qty });
    }

    removeItem(productName) {
        this.items = this.items.filter(i => i.product.name !== productName);
    }

    updateStatus(newStatus) {
        this.status = newStatus;
    }

    toJSON() {
        return {
            id: this.id,
            items: this.items.map(i => ({ product: i.product, qty: i.qty })),
            status: this.status,
            // serialize as ISO string
            createdAt: this.createdAt.toISOString(),
            total: this.getTotal()
        };
    }

    static fromCart(id, cart) {
        const items = (cart && cart.getItems) ? cart.getItems().map(it => ({ product: it.product, qty: it.qty })) : [];
        // createdAt as Date, status forced to 'pending'
        return new Order(id, items, 'pending', new Date());
    }

    getCreatedAtLocale(locale = 'es-ES') {
        try {
            return this.createdAt.toLocaleString(locale, { dateStyle: 'short', timeStyle: 'short' });
        } catch (e) {
            return String(this.createdAt);
        }
    }
}
