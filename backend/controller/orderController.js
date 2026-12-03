import { validateCart } from "../utils/validateCart.js"
import Order from "../model/order.js";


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

    const VAT = Math.round(subTotal * 0.07 * 100)/100

    const total = subTotal + VAT;

    const order = await Order.create({
      customerEmail: req.email,
      items: validatedItem,
      subTotal,
      VAT,
      total,
      orderStatus: "pending",
    });

    return res.status(201).json({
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
    return res.status(400).json({
      message: err.message,
      success: false
    })
  }
}