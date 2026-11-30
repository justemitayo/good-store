import api from "@/lib/axios";
import { cartRequest, cartResponse } from "../types/cart";
import { useAuthStore } from "../store/auth.store";

const token = useAuthStore.getState().auth?.accessToken
export const createOrder = async(payload: cartRequest): Promise<cartResponse> => {
  const res = await api.post('/createOrder', payload, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.data
}