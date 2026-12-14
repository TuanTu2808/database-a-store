const mongoose = require('mongoose');

const paymentMethodSchema = new mongoose.Schema(
  {
    method_name: { 
        type: String, 
        required: true },
    method_code: { 
        type: String, 
        required: true, 
        unique: true, 
        uppercase: true },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: true, collection: 'payment_methods' }
);

module.exports = mongoose.model('PaymentMethod', paymentMethodSchema);