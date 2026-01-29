import { Product } from "../classes/product.js";
import { ProductCategory } from "../classes/productCategory.js";

export class ProductDatabase
{
    static async getData() // Static hace nuestra función estática
    {
        const file = await fetch("../../data/data.json");
        const json = await file.json();

        let categories = [];

        json.forEach(category => {
            let products = [];

            category.products.forEach(product => {
                products.push(new Product(product.name, product.price));
            });

            categories.push(new ProductCategory(category.name, products));
        });
        return categories;
    }
}