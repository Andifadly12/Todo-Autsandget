import { useQuery } from "@tanstack/react-query";
import { getTasx } from "../api/TaxtApi";

export const useTask = () => {
  return useQuery({
    queryKey: ["task"],
    queryFn: getTasx,
  });
};
