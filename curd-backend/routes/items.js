const express = require('express');
const router = express.Router();
const asyncHandler = require('../middleware/asyncHandler');
const itemController = require('../controllers/itemController');

// GET all
router.get('/', asyncHandler(itemController.getItems));

// POST create
router.post('/', asyncHandler(itemController.createItem));

// PUT update
router.put('/:id', asyncHandler(itemController.updateItem));

// DELETE
router.delete('/:id', asyncHandler(itemController.deleteItem));

module.exports = router;
