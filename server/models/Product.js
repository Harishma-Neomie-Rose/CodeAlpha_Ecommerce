const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  image: { type: String }, // ✅ store relative image path (e.g. "/uploads/iphone15.jpg")
  countInStock: { type: Number, default: 0 }
});

module.exports = mongoose.model('Product', productSchema);
