import api from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const useObterTiposDominio = () => {
  return useQuery({
    queryKey: ["tipos-dominio"],
    queryFn: async () => {
      const { data: response } = await api.get("/tdp");
      return response;
    },
  });
};
