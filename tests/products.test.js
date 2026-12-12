import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const products = require("../data/products.js");

const REQUIRED_FIELDS = {
  id: "string",
  name: "string",
  category: "string",
  price: "number",
  description: "string",
  inStock: "boolean",
};

const TYPE_CHECKS = {
  string: (value) => typeof value === "string",
  number: (value) => typeof value === "number",
  boolean: (value) => typeof value === "boolean",
};

Deno.test("products is a non-empty list", () => {
  if (!Array.isArray(products)) throw new Error("products is not an array");
  if (products.length === 0) throw new Error("products is empty");
});

Deno.test("every product has the required fields", () => {
  for (const product of products) {
    for (const [field, type] of Object.entries(REQUIRED_FIELDS)) {
      if (!TYPE_CHECKS[type](product[field])) {
        throw new Error(
          `product ${product.id ?? "?"} has invalid "${field}" (expected ${type})`,
        );
      }
    }
    if (!(product.price > 0)) {
      throw new Error(`product ${product.id} has a non-positive price`);
    }
  }
});

Deno.test("product ids are unique", () => {
  const ids = new Set();
  for (const product of products) {
    if (ids.has(product.id)) throw new Error(`duplicate id: ${product.id}`);
    ids.add(product.id);
  }
});

Deno.test("expected categories exist", () => {
  const categories = new Set(products.map((p) => p.category));
  for (const expected of ["Fruits", "Vegetables", "Dairy", "Bakery"]) {
    if (!categories.has(expected)) {
      throw new Error(`missing category: ${expected}`);
    }
  }
});
