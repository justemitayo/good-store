import api from "@/lib/axios";
import { cartRequest, cartResponse } from "../types/cart";

export const createOrder = async(payload: cartRequest): Promise<cartResponse> => {
  const res = await api.post('/createOrder', payload);
  return res.data
}