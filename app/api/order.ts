import api from "@/lib/axios";
import { cartRequest, cartResponse } from "../types/cart";
import { useAuthStore } from "../store/auth.store";

export const createOrder = async(payload: cartRequest): Promise<cartResponse> => {

const token = useAuthStore.getState().auth?.accessToken


  const res = await api.post('/createOrder', payload, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.data
}