const { Product } = require("../src/models");

const fakeProduct = async () => {
  return Product.create({
    name: "Test Product",
    category: "Test",
    price: 10.0,
    available: true,
  });
};

module.exports = { fakeProduct };