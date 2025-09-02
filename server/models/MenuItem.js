const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const menuItemSchema = new Schema({
  nameKey: { type: String, required: true },
  descriptionKey: { type: String, required: true },
  price: { type: Number, required: true },
  categoryKey: { type: String, required: true },
  imageUrl: { type: String, required: true },
  isVeg: { type: Boolean, default: true }
}, {
  timestamps: true
});

const MenuItem = mongoose.model('MenuItem', menuItemSchema);

module.exports = MenuItem;
