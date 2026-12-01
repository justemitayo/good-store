import mongoose, { Schema } from "mongoose";



const orderCartSchema = new Schema({
  product: {
    type: Schema.Types.ObjectId,
    ref: 'product',
    required: true
  },
  name:{
    type: String,
    required: true,
    trim: true
  }, 
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  image: {
    url: String,
    publicId: String
  },
  option: [
    {
      title: String, 
      value: [String]
    }
  ]
})

const orderSchema = new Schema({
  customerEmail: {
    type: String,
    required: true
  },

  items: {
    type: [orderCartSchema],
    required: true
  },

  subTotal: {
    type: Number,
    required: true
  },
  VAT: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  orderStatus:{
    type: String,
    default: 'pending',
    required: true

  }
}, {timestamps: true})

export default mongoose.model('order', orderSchema)