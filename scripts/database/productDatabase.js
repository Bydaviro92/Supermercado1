import { Product } from "../classes/product.js";
import { ProductCategory } from "../classes/productCategory.js";

export class ProductDatabase {
    static async getData() {
        const file = await fetch("./data/data.json");
        const json = await file.json();

        const categories = json.map(category => {
            const products = (category.products || []).map(product => new Product(
                product.name,
                product.price ?? 0,
                product.description ?? "",
                product.category ?? "",
                !!product.destacado,
                product.image ?? ""
            ));
            return new ProductCategory(category.name, products);
        });

        return categories;
    }

    static async getFeaturedCategory() {
        const categories = await this.getData();
        const featured = [];
        categories.forEach(cat => {
            cat.products.forEach(p => {
                if (p.destacado) featured.push(p);
            });
        });
        return new ProductCategory("Home", featured);
    }
} 