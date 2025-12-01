const mongoose = require('mongoose');
const { Schema } = mongoose;

const ColorVariantSchema = new Schema({
  colorName: { type: String, required: true },
  quantity: { type: Number, required: true },
  weightKg: { type: Number, required: true },
  lengthCm: { type: Number, required: true },
  heightCm: { type: Number, required: true },
  widthCm: { type: Number, required: true },
  material: { type: String, required: true }
}, { _id: false });

const ProductSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  discountedPrice: { type: Number, required: true },
  media: [{ type: String }],
  colours: [ColorVariantSchema],
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
