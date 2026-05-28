import { useQuery } from "@tanstack/react-query";
import { fetchOrders } from "../services/orderService";

export const useOrders = () => {
  return useQuery({
    queryKey: ["orders"],
    queryFn: fetchOrders,
  });
};