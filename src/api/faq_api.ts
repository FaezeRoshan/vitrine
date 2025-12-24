import api from "./axios";
import type { Faq } from "../types/faq";

export const getFaqs = async (): Promise<Faq[]> => {
  const response = await api.get<Faq[]>("/faq");
  return response.data;
};



