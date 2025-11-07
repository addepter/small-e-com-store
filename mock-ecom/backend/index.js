const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const Product = require('./models/Product');
const CartItem = require('./models/CartItem');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mock_ecom';

// connect
mongoose.connect(MONGODB_URI).then(()=> console.log('Mongo connected')).catch(err=>{
  console.error(err);
  process.exit(1);
});

// Routes

// GET /api/products
app.get('/api/products', async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

// GET /api/cart
app.get('/api/cart', async (req, res) => {
  const items = await CartItem.find({}).populate('product').exec();
  const total = items.reduce((s,it)=> s + it.qty * it.product.price, 0);
  res.json({items, total});
});

// POST /api/cart
app.post('/api/cart', async (req, res) => {
  try {
    const { productId, qty } = req.body;
    if (!productId || !qty) return res.status(400).json({error: 'productId and qty required'});
    // if exists, update qty
    let item = await CartItem.findOne({ product: productId });
    if (item) {
      item.qty += qty;
      await item.save();
    } else {
      item = new CartItem({ product: productId, qty });
      await item.save();
    }
    const populated = await item.populate('product');
    res.status(201).json(populated);
  } catch (err) {
    console.error(err);
    res.status(500).json({error:'server error'});
  }
});

// DELETE /api/cart/:id (cart item id)
app.delete('/api/cart/:id', async (req, res) => {
  try {
    const id = req.params.id;
    await CartItem.findByIdAndDelete(id);
    res.json({success: true});
  } catch (err) {
    res.status(500).json({error:'server error'});
  }
});

// POST /api/checkout
app.post('/api/checkout', async (req, res) => {
  try {
    const { cartItems, name, email } = req.body;
    if (!cartItems || !Array.isArray(cartItems)) return res.status(400).json({error:'cartItems array required'});
    // compute total
    let total = 0;
    for (const ci of cartItems) {
      const p = await Product.findById(ci.productId);
      if (!p) return res.status(400).json({error:'invalid product in cart'});
      total += p.price * (ci.qty||1);
    }
    const receipt = { total, timestamp: new Date().toISOString(), name: name || null, email: email || null };
    // Clear cart (mock)
    await CartItem.deleteMany({});
    res.json({ receipt });
  } catch (err) {
    console.error(err);
    res.status(500).json({error:'server error'});
  }
});

app.listen(PORT, ()=> console.log('Server listening on', PORT));
