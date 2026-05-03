const db = require("../../src/models");
const { Product } = db;

beforeAll(async () => {
  await db.sequelize.sync({ force: true });
});

test("Create product", async () => {
  const product = await Product.createProduct({
    name: "Phone",
    category: "Electronics",
    price: 100,
  });
  expect(product.id).toBeDefined();
});

test("Find by name", async () => {
  const results = await Product.findByName("Phone");
  expect(results.length).toBeGreaterThan(0);
});

test("Find by category", async () => {
  const results = await Product.findByCategory("Electronics");
  expect(results.length).toBeGreaterThan(0);
});

test("Find by availability", async () => {
  const results = await Product.findByAvailability(true);
  expect(results.length).toBeGreaterThan(0);
});