
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { products, categories } from "./products.js";

describe("E-commerce Product Tests", () => {

  it("should contain products", () => {
    assert.ok(products.length > 0);
  });

  it("should have unique product IDs", () => {
    const ids = products.map(product => product.id);
    assert.equal(new Set(ids).size, ids.length);
  });
  
  it("demonstrates a failing test", () => {
  assert.equal(2 + 2, 5);
});

  it("should have valid product names and prices", () => {
    products.forEach(product => {
      assert.ok(product.name);
      assert.ok(product.price > 0);
    });
  });

  it("should have valid product categories", () => {
    products.forEach(product => {
      assert.ok(categories.includes(product.category));
    });
  });

  it("should have valid ratings", () => {
    products.forEach(product => {
      assert.ok(product.rating >= 0 && product.rating <= 5);
    });
  });

  it("should have product images", () => {
    products.forEach(product => {
      assert.ok(product.image);
      assert.ok(product.fallbackImage);
    });
  });

});
