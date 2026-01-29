export class Product {
    constructor(name, price = 0, description = "") {
        this.name = name;
        this.description = description;
        this.price = price;
    }
}