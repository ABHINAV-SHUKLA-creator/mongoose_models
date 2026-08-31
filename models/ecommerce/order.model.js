import mongoose from 'mongoose'

const itemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'product',
      required: true,
    },
    quantity:{
      type: Number,
      required: true,
    }
  }
)

const orderSchema = new mongoose.Schema(
  {
   orderPrice: {
     type: Number,
     required: true,
   },
   product: {
     type: String,
   },
   customer: {
     type: mongoose.Schema.Types.ObjectId,
     ref: 'user',
     required: true,
   },
   orderItem:{
     type: [itemSchema]
   },
   address:{
     type:String,
     required: true,
   },
   status: {
     type: String,
     enum: ['Pending','Cancelled','delivered'],
     default: 'Pending',
   }
  },{timestamps: true})

export const Order = mongoose.model('Order', orderSchema)  