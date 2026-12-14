const mongoose = required('mongoose')
const productVariantSchema = new mongoose.Schema({
    product_variant_name: { 
        type: String, 
        required: true 
    },
    price: { 
        type: Number, 
        required: true, 
        min: 0 
    },
    sale_price: { 
        type: Number, 
        default: null, 
        min: 0 
    },
    quantity: { 
        type: Number, 
        required: true, 
        default: 0, 
        min: 0 
    },
    stock_status: {
        type: String,
        enum: ['in_stock', 'out_of_stock','low_stock'],
        default: 'in_stock',
    },
    is_active: { 
        type: Boolean, 
        default: true 
    },
})

const productSchema = new mongoose.Schema(
  {
    id_category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
      required: true,
    },
    product_name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    usage_instructions: { type: String, default: '' },
    main_image_url: { type: String, required: true },
    //Hình ảnh chi tiết
    images: [{ type: String }], 
    //Nhúng bảng producVariantSchema
    variants: [productVariantSchema],
  },
  { timestamps: true, collection: 'product' }
);

module.exports = mongoose.model('Product', productSchema);