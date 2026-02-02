import { ProductDatabase } from "./database/productDatabase.js";

const categories = await ProductDatabase.getData();
const app = document.getElementById('app') || document.body;

if (categories && categories.length > 0) {
    categories.forEach(cat => cat.render(app));
} else {
    const p = document.createElement('p');
    p.textContent = 'No hay categorías disponibles';
    app.appendChild(p);
}