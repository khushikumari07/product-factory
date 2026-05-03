const request = require("supertest");
const app = require("../../src/app");

test("Create product API", async () => {
  const res = await request(app)
    .post("/products")
    .send({ name: "Laptop", category: "Tech", price: 500 });

  expect(res.statusCode).toBe(201);
});

test("List products", async () => {
  const res = await request(app).get("/products");
  expect(res.statusCode).toBe(200);
});