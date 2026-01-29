import { ProductCategory } from "./classes/productCategory.js";
import { ProductDatabase } from "./database/productDatabase.js";

const categories = await ProductDatabase.getData();

let categorySample = new ProductCategory("Carne");
categorySample.render();