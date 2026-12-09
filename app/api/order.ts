import api from "@/lib/axios";
import { cartRequest, cartResponse } from "../types/cart";
import { ordersResponse, singleOrderResponse } from "../types/order";

export const createOrder = async(payload: cartRequest): Promise<cartResponse> => {
  const res = await api.post('/orders/createOrder', payload, {
    requiresAuth: true
  });
  return res.data
};

export const getOrder = async():Promise<ordersResponse> => {
  const res = await api.get('/orders/order', {
    requiresAuth: true
  });
  return res.data;
}

export const getSingleOrder = async(id: string): Promise<singleOrderResponse> => {
  const res =  await api.get(`/orders/order/${id}`, {
    requiresAuth: true
  });
  return res.data
}