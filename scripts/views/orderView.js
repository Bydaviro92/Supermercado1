export class OrderView {
    constructor(orders = [], container = null, onBack = () => {}) {
        this.orders = orders;
        this.container = container || document.getElementById('app');
        this.onBack = onBack;
    }

    clear() {
        if (this.container) this.container.innerHTML = '';
    }

    render() {
        this.clear();

        const section = document.createElement('section');
        section.className = 'orders-view';

        const header = document.createElement('div');
        header.className = 'orders-header';
        const h2 = document.createElement('h2');
        h2.textContent = 'Pedidos';
        header.appendChild(h2);

        const backBtn = document.createElement('button');
        backBtn.type = 'button';
        backBtn.className = 'back-btn';
        backBtn.textContent = '← Volver';
        backBtn.addEventListener('click', () => this.onBack());
        header.appendChild(backBtn);

        section.appendChild(header);

        if (!this.orders || this.orders.length === 0) {
            const empty = document.createElement('div');
            empty.className = 'empty-orders';
            empty.innerHTML = '<p>No hay pedidos registrados</p>';
            section.appendChild(empty);
        } else {
            const list = document.createElement('div');
            list.className = 'orders-list';

            this.orders.forEach(order => {
                const card = document.createElement('article');
                card.className = 'order-card';

                const meta = document.createElement('div');
                meta.className = 'order-meta';
                const dateStr = (order.getCreatedAtLocale) ? order.getCreatedAtLocale() : new Date(order.createdAt).toLocaleString('es-ES', { dateStyle: 'short', timeStyle: 'short' });
                meta.innerHTML = `
                    <div><strong>ID:</strong> ${order.id}</div>
                    <div><strong>Fecha:</strong> ${dateStr}</div>
                    <div><strong>Estado:</strong> ${order.status}</div>
                    <div><strong>Total:</strong> $${Number(order.getTotal ? order.getTotal() : order.total || 0).toFixed(2)}</div>
                `;
                card.appendChild(meta);

                const table = document.createElement('table');
                table.className = 'order-items';
                table.innerHTML = `
                    <thead>
                        <tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th></tr>
                    </thead>
                `;
                const tbody = document.createElement('tbody');
                (order.items || []).forEach(it => {
                    const tr = document.createElement('tr');
                    const price = Number(it.product?.price) || 0;
                    const qty = Number(it.qty) || 0;
                    const subtotal = price * qty;
                    tr.innerHTML = `
                        <td>${it.product?.name || '—'}</td>
                        <td>$${price.toFixed(2)}</td>
                        <td>${qty}</td>
                        <td>$${subtotal.toFixed(2)}</td>
                    `;
                    tbody.appendChild(tr);
                });
                table.appendChild(tbody);
                card.appendChild(table);

                list.appendChild(card);
            });

            section.appendChild(list);
        }

        this.container.appendChild(section);
    }
}
