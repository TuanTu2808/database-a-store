const mongoose = require('mongoose');

const addressShipSchema = new mongoose.Schema({
  receiver_name: { 
    type: String, 
    required: true },
  phone: { 
    type: String, 
    required: true },
  province: { 
    type: String, 
    required: true },
  ward: { 
    type: String, 
    required: true },
  address_detail: { 
    type: String, 
    required: true },
  is_default: { 
    type: Boolean, 
    default: false },
});

const userSchema = new mongoose.Schema(
  {
    name: { 
        type: String, 
        required: true, 
        trim: true },
    phone: { 
        type: String, 
        required: true, 
        unique: true ,
        trim: true,
        maxlength: 12
    },
    email: { 
        type: String, 
        required: true, 
        unique: true, 
        lowercase: true 
    },
    password: { 
        type: String,
        required: true 
    },
    image: { 
        type: String, 
        default: '' 
    },
    role: { 
        type: String, 
        enum: ['customer', 'staff', 'admin'], 
        default: 'customer' 
    },
    refresh_token_hash: { 
        type: String, 
        default: null 
    },
    refresh_token_expired: { 
        type: Date, 
        default: null },
    // Nhúng danh sách thông tin mảng địa chỉ giao hàng từ addressShipSchema
    addresses: [addressShipSchema], 
  },
  { timestamps: true, collection: 'users' }
);

module.exports = mongoose.model('User', userSchema);