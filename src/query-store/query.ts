import { QueryClient } from 'react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false // Hamma so'rovlar uchun qayta urinishni o'chirish
    }
  }
});

export default queryClient;
