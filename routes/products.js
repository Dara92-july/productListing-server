const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const upload = require('../middleware/upload');

router.post('/', upload.array('media', 10), async (req, res) => {
  try {
    const { 
      title, 
      description, 
      price, 
      discountedPrice, 
      colours,
      userId  
    } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "User ID is required" });
    }

    let colourArr = [];
    if (colours) {
      try { 
        colourArr = JSON.parse(colours); 
      } catch (e) { 
        return res.status(400).json({ error: "Invalid colours JSON" }); 
      }
    }

    const mediaPaths = (req.files || []).map(f => `/uploads/${f.filename}`);

    const product = new Product({
      title,
      description,
      price: Number(price),
      discountedPrice: discountedPrice ? Number(discountedPrice) : Number(price),
      media: mediaPaths,
      colours: colourArr,
      user: userId 
    });

    await product.save();
    res.status(201).json(product);

  } catch (err) {
    console.error("Product creation error:", err);
    res.status(500).json({ error: "Server error", details: err.message });
  }
});


router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: 'Not found' });
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/user/:id', async (req, res) => {
  try {
    const products = await Product.find({ user: req.params.id }).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

router.put('/:id', upload.array('media', 10), async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});


module.exports = router;
