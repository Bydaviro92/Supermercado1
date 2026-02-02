export class Product {
    constructor(name, price = 0, description = "", category = "", destacado = false) {
        this.name = name;
        this.description = description;
        this.price = price;
        this.category = category;
        this.destacado = destacado;
    }
}