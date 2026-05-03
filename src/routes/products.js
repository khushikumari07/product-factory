const express = require("express");
const router = express.Router();
const { Product } = require("../models");

// CREATE
router.post("/", async (req, res) => {
  const product = await Product.createProduct(req.body);
  res.status(201).json(product);
});

// READ
router.get("/:id", async (req, res) => {
  const product = await Product.getById(req.params.id);
  if (!product) return res.sendStatus(404);
  res.json(product);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const product = await Product.updateProduct(req.params.id, req.body);
  if (!product) return res.sendStatus(404);
  res.json(product);
});

// DELETE
router.delete("/:id", async (req, res) => {
  const result = await Product.deleteProduct(req.params.id);
  if (!result) return res.sendStatus(404);
  res.sendStatus(204);
});

// LIST
router.get("/", async (req, res) => {
  const { name, category, available } = req.query;

  let results;

  if (name) results = await Product.findByName(name);
  else if (category) results = await Product.findByCategory(category);
  else if (available !== undefined)
    results = await Product.findByAvailability(available === "true");
  else results = await Product.listAll();

  res.json(results);
});

module.exports = router;