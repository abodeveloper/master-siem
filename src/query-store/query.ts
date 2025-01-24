import { QueryClient } from 'react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false, // Hamma so'rovlar uchun qayta urinishni o'chirish
      refetchOnWindowFocus: false, // Brauzer oynasi fokuslanganda fetch qilmaslik
      //keepPreviousData: true, // Oldingi ma'lumotlarni saqlab qolish
      //staleTime: 1000 * 60 * 0.5, // 0.5 daqiqa davomida ma'lumotlar yangi hisoblanadi
      //cacheTime: 1000 * 60 * 5 // 5 daqiqa davomida ma'lumotlar cache'da saqlanadi
    }
  }
});

export default queryClient;
