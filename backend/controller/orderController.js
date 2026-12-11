import { validateCart } from "../utils/validateCart.js"
import Order from "../model/order.js";
import mongoose from 'mongoose';



export const CreateOrder = async(req, res) => {
  try{
    const validatedItem = await validateCart(req.body.cart);
    if(!validatedItem || validatedItem.length === 0) {
      return res.status(400).json({
        message: `the cart does not exist`,
        success: false 
      })
    };
    const subTotal = validatedItem.reduce((total, item) => {
      return total + item.price * item.quantity}, 0
    );

    const VAT = Math.round(subTotal * 0.007 * 100)/100

    const total = subTotal + VAT;

    const order = await Order.create({
      customerEmail: req.email,
      items: validatedItem,
      subTotal,
      VAT,
      total,
      orderStatus: "pending",
    });

    res.status(201).json({
      message: "Order created successfully",
      success: true,
      data: {
        orderId: order._id,
        subTotal: order.subTotal,
        VAT: order.VAT,
        total: order.total,
        orderStatus: order.orderStatus,
      },
    });
  } catch (err){
    return res.status(500).json({
      message: err.message,
      success: false
    })
  }
}

export const getOrder = async(req, res) => {
  try {
    const findOrder = await Order.find({ customerEmail: req.email}).sort({createdAt: -1}).exec();

    if(findOrder.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'This order does not exist',
        data: []
      })
    }

    res.status(200).json({
      success: true,
      message: 'Orders successful',
      data: findOrder

    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}

export const singleOrder = async(req, res) => {
  try{
    if(!req.params.id){
      return res.status(400).json({
        success: false, 
        message: 'order id is required'
      });
    };

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order ID'
      });
    }

    const findOrder = await Order.findOne({_id:req.params.id, customerEmail: req.email}).exec();

    if(!findOrder) {
      return res.status(404).json({
        success: false,
        message: `Order ID ${req.params.id} not found `
      })
    };

    res.status(200).json({
      success: true,
      message: 'Individual order successful',
      data: findOrder

    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    })
  }
}