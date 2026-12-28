import express from 'express';
import { readItems, Item } from '../utils/jsonStorage';

const router = express.Router();

// GET /api/items - Get all items with optional filters
router.get('/', (req, res) => {
  try {
    const items = readItems();
    const { category } = req.query;

    let filteredItems = items;

    if (category && typeof category === 'string') {
      filteredItems = items.filter(item => item.category === category);
    }

    res.json(filteredItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// GET /api/items/:id - Get single item by ID
router.get('/:id', (req, res) => {
  try {
    const items = readItems();
    const item = items.find(i => i.id === req.params.id);

    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(item);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch item' });
  }
});

export default router;
