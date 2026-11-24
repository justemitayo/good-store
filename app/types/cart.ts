export interface serverResponse<T> {
  message: string,
  success: boolean,
  data?: T;
}
export interface CartItem {
  _id: string;
  cartId: string;
  name: string;
  price: number;
  cartQuantity: number;
  image: {
    url: string;
    publicId: string;
  };
  option: {
    title: string;
    value: string
  }[]
}

export interface cartRequest {
  cart: CartItem[]
};

export type cartResponse = serverResponse<{
    orderId: string;
    subTotal: number;
    VAT: number;
    total: number;
    orderStatus: string;
}>

export interface AddCartItem {
  _id: string;
  name: string;
  category: string;
  price: number;
  cartQuantity: number;
  image: {
    url: string;
    publicId: string;
  };
  option: {
    title: string;
    value: string
  }[]
}