import product from '../model/product.js';

export const validateCart = async(cartItem) => {
  const validateItems = [];

  for(const item of cartItem) {
    const productExist = await product.findById(item._id);
    if(!productExist) {
      throw new Error(`product ${item.name} does not exist`)
    };

    if(item.cartQuantity > productExist.quantity) {
      throw new Error(`Insufficient stock for ${productExist.name}`)
    };

    for (const selectedOption of item.option) {
      const validOption = productExist.option.find((option) => 
        option.title === selectedOption.title && option.value.includes(selectedOption.value)
      );

      if(!validOption) {
        throw new Error(`invalid option for ${productExist.name}`)
      }
    }

    validateItems.push({
      product: productExist._id,
      name: productExist.name,
      price: productExist.price,
      quantity: item.cartQuantity,
      image: productExist.image,
      option: item.option

    });

   
  }
  return validateItems;
}