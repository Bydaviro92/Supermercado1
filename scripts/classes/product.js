export class Product {
    /**
     * @param {string} name
     * @param {number} price
     * @param {string} description
     * @param {string} category
     * @param {boolean} destacado
     * @param {string} image - Ruta relativa o URL de la imagen (opcional)
     */
    constructor(name, price = 0, description = "", category = "", destacado = false, image = "") {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.destacado = destacado;
        this.image = image;
    }
} 