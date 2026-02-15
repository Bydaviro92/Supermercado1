export class ProductCategoryView {
    constructor(productCategory, container, cart = null) {
        this.productCategory = productCategory;
        this.container = container || document.getElementById('app');
        this.cart = cart;
    }

    clear() {
        if (this.container) this.container.innerHTML = '';
    }

    render() {
        this.clear();

        const section = document.createElement('section');
        section.className = 'product-category';

        const h2 = document.createElement('h2');
        h2.textContent = this.productCategory.name;
        section.appendChild(h2);

        const grid = document.createElement('div');
        grid.className = 'product-grid';

        if (!this.productCategory.products || this.productCategory.products.length === 0) {
            const p = document.createElement('p');
            p.textContent = 'No hay productos para esta categoría.';
            section.appendChild(p);
        } else {
            this.productCategory.products.forEach(prod => {
                const card = document.createElement('article');
                card.className = 'product-card';

                if (prod.destacado) {
                    const badge = document.createElement('span');
                    badge.className = 'badge';
                    badge.textContent = 'Destacado';
                    card.appendChild(badge);
                }

                // Imagen (si está definida en el producto)
                if (prod.image) {
                    const img = document.createElement('img');
                    img.className = 'product-image';
                    img.src = "Images/" + prod.image;
                    img.alt = prod.name;
                    card.appendChild(img);
                }

                const name = document.createElement('h3');
                name.textContent = prod.name;

                const desc = document.createElement('p');
                desc.className = 'desc';
                desc.textContent = prod.description || '';

                const price = document.createElement('p');
                price.className = 'price';
                price.textContent = `$${(Number(prod.price) || 0).toFixed(2)}`;

                const actions = document.createElement('div');
                actions.className = 'product-actions';
                const addBtn = document.createElement('button');
                addBtn.type = 'button';
                addBtn.className = 'add-btn';
                addBtn.textContent = 'Añadir a la cesta';
                addBtn.addEventListener('click', () => {
                    if (this.cart) {
                        this.cart.add(prod);
                        addBtn.classList.add('added');
                        addBtn.textContent = 'Añadido ✓';
                        addBtn.disabled = true;
                        setTimeout(() => {
                            addBtn.classList.remove('added');
                            addBtn.textContent = 'Añadir a la cesta';
                            addBtn.disabled = false;
                        }, 1200);
                    } else {
                        alert('No hay cesta disponible');
                    }
                });
                actions.appendChild(addBtn);

                card.appendChild(name);
                card.appendChild(desc);
                card.appendChild(price);
                card.appendChild(actions);

                grid.appendChild(card);
            });

            section.appendChild(grid);
        }

        this.container.appendChild(section);
    }
} 