const request = require("supertest");
const app = require("../../src/app");
const { When, Then } = require("@cucumber/cucumber");
const assert = require("assert");

let response;

When("I create a product", async function () {
  response = await request(app)
    .post("/products")
    .send({ name: "BDD Product", category: "Test", price: 50 });
});

Then("the product should be created", function () {
  assert.equal(response.statusCode, 201);
});

When("I request all products", async function () {
  response = await request(app).get("/products");
});

Then("I should get a list of products", function () {
  assert.equal(response.statusCode, 200);
});