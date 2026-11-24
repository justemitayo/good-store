import { createOrder } from "@/app/api/order";
import { cartRequest, cartResponse } from "@/app/types/cart";
import { useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";

export const useCreateOrder = ():UseMutationResult<cartResponse, Error, cartRequest> => {
  const queryClient = useQueryClient();

  return useMutation<cartResponse, Error, cartRequest>({
    mutationFn: createOrder,

    onSuccess: () => {
      queryClient.invalidateQueries({queryKey: ['getOrder']})
    }
  });

  
}
  