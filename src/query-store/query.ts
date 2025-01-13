import { QueryClient } from 'react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Hamma so'rovlar uchun qayta urinishni o'chirish
      refetchOnWindowFocus: false, // Brauzer oynasi fokuslanganda fetch qilmaslik
      keepPreviousData: true // Oldingi ma'lumotlarni saqlab qolish
    }
  }
});

export default queryClient;
