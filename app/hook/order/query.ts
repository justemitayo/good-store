import { getOrder, getSingleOrder } from "@/app/api/order";
import { ordersResponse, singleOrderResponse } from "@/app/types/order";
import { useQuery } from "@tanstack/react-query";

export const useGetOrder = () => {
  return useQuery<ordersResponse, Error>({
    queryKey: ['getOrders'],
    queryFn: getOrder
  })
};

export const useGetSingleOrder = (id: string) => {
  return useQuery<singleOrderResponse, Error>({
    queryKey:['getSingleOrder', id],
    queryFn: () => getSingleOrder(id),
    enabled: !!id
  })
}