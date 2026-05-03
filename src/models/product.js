module.exports = (sequelize, DataTypes) => {
  const Product = sequelize.define("Product", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: DataTypes.STRING,
    price: DataTypes.FLOAT,
    available: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  });

  // CRUD + search methods

  Product.createProduct = (data) => Product.create(data);

  Product.getById = (id) => Product.findByPk(id);

  Product.updateProduct = async (id, data) => {
    const product = await Product.findByPk(id);
    if (!product) return null;
    return product.update(data);
  };

  Product.deleteProduct = async (id) => {
    const product = await Product.findByPk(id);
    if (!product) return null;
    await product.destroy();
    return true;
  };

  Product.listAll = () => Product.findAll();

  Product.findByName = (name) =>
    Product.findAll({ where: { name } });

  Product.findByCategory = (category) =>
    Product.findAll({ where: { category } });

  Product.findByAvailability = (available) =>
    Product.findAll({ where: { available } });

  return Product;
};