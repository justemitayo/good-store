import { validateCart } from "../utils/validateCart"

export const CreateOrder = async(req, res) => {
  try{
    const validatedItem = await validateCart(req.body.cart);
    
  } catch (err){
    return res.status(400).json({
      message: err.message,
      success: false
    })
  }
}