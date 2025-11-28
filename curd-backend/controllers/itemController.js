const Item = require('../models/Item');

// GET /api/items
exports.getItems = async (req, res) => {
  // optional: support simple query ?q=term
  const q = req.query.q ? { text: { $regex: req.query.q, $options: 'i' } } : {};
  const items = await Item.find(q).sort({ createdAt: -1 });
  res.json(items);
};

// POST /api/items
exports.createItem = async (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ message: 'Text is required' });
  }
  const item = await Item.create({ text: text.trim() });
  res.status(201).json(item);
};

// PUT /api/items/:id
exports.updateItem = async (req, res) => {
  const { id } = req.params;
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ message: 'Text is required' });
  }

  const item = await Item.findByIdAndUpdate(
    id,
    { text: text.trim() },
    { new: true, runValidators: true }
  );

  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }

  res.json(item);
};

// DELETE /api/items/:id
exports.deleteItem = async (req, res) => {
  const { id } = req.params;
  const item = await Item.findByIdAndDelete(id);
  if (!item) {
    return res.status(404).json({ message: 'Item not found' });
  }
  res.json({ message: 'Item deleted', id: item._id });
};
