import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    item: {
      type: String,
      required: true,
      unique: true,
    },
    description:{
      type: String,
      required: true,
    },
    productImage: {
      type: string,
    },
    price: {
      type: Number,
      default: 0,
    },
    stock: {
      type: Number,
      default: 0,
      min:[0,"out of stock"]
    },
    discount: {
      type: Number,
      default: 0,
      min: [0, 'Discount cannot be negative'],
      max: [100, 'Discount cannot exceed 100%'],
    },
    category:{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'catagory',
      required: true
    }
  },{timestamp: true})

export const product = mongoose.model('product', productSchema)  