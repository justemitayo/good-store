import { serverResponse } from "./auth";

export interface orderItem {
  product: string;
  name: string;
  price: number;
  quantity: number;
  image: {
    url: string;
    publicId: string;
  };
  option: {
    title: string;
    value: string;
  }[]
};

export interface order {
  _id: string;
  customerEmail: string;
  items: orderItem[];
  subTotal: number;
  VAT: number;
  total: number;
  orderStatus: string
};

export type ordersResponse = serverResponse<order[]>;

export type singleOrderResponse = serverResponse<order>

