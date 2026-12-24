const Category = require('../models/Category');

// @desc  Get all categories for user
// @route GET /api/categories
exports.getCategories = async (req, res) => {
  try {
    const categories = await Category.find({ user: req.user._id }).sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Add category
// @route POST /api/categories
exports.addCategory = async (req, res) => {
  const { name, icon, color } = req.body;
  try {
    const existing = await Category.findOne({ user: req.user._id, name: { $regex: new RegExp(`^${name}$`, 'i') } });
    if (existing) return res.status(400).json({ message: 'Category already exists' });

    const category = await Category.create({ user: req.user._id, name, icon, color });
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Update category
// @route PUT /api/categories/:id
exports.updateCategory = async (req, res) => {
  try {
    const category = await Category.findOne({ _id: req.params.id, user: req.user._id });
    if (!category) return res.status(404).json({ message: 'Category not found' });

    const { name, icon, color } = req.body;
    category.name = name ?? category.name;
    category.icon = icon ?? category.icon;
    category.color = color ?? category.color;

    await category.save();
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc  Delete category
// @route DELETE /api/categories/:id
exports.deleteCategory = async (req, res) => {
  try {
    const category = await Category.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
