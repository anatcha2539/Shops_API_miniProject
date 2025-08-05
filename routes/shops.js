const express = require('express');
const router = express.Router();
const Shop = require('../models/shops');
const bcrypt = require('bcrypt');
const verifyToken = require('../middlewares/tokenHandle');


router.post('/', verifyToken, async (req, res) => {
  try {
    const { name, address } = req.body;
    const shop = await Shop.create({ name, address });
    res.status(201).json({ message: 'Shop created successfully', shop });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.get('/', async (req, res) => {
  try {
    const { name } = req.query;
    const where = name ? { name } : undefined;
    const shops = await Shop.findAll({ where });
    res.status(200).json(shops);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.put('/:id', verifyToken, async (req, res) => {
  try {
    const { name, address } = req.body;
    const { id } = req.params;
    const shop = await Shop.findByPk(id);
    if (!shop) return res.status(404).json({ message: 'Shop not found' });
    await shop.update({ name, address });
    res.status(200).json({shop, message: 'Shop updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Shop.destroy({ where: { id } });
    if (!deleted) return res.status(404).json({ message: 'Shop not found' });
    res.status(200).json({ message: 'Shop deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
