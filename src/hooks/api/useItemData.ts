import ApiService from 'api/ApiService';
import { useMemo } from 'react';
import { useQuery } from 'react-query';

interface RangeDate {
  time_from: string | number;
  time_till: string | number;
}

interface UseHookResult {
  data: any[];
  isSuccess: boolean;
  isLoading: boolean;
}

const prepareData = (data: any[]): any[] => {
  return data;
};

const useItemData = (
  itemid: string | number,
  rf_rate: number = 60,
  rangeDate?: RangeDate
): UseHookResult => {
  // Parametrlar
  const params = {
    output: 'extend',
    ...(itemid && { itemid }),
    ...(rangeDate && { time_from: rangeDate.time_from, time_till: rangeDate.time_till })
  };

  const {
    data = [],
    isLoading,
    isRefetching,
    isSuccess,
    ...rest
  } = useQuery({
    queryKey: ['item-data', params],
    queryFn: () => ApiService.AnyRequest('item.get_full', { ...(params || {}) }),
    select: (response: any) => {
      if (Array.isArray(response) || (typeof response === 'object' && response !== null)) {
        return response;
      }
      return [];
    },
    refetchInterval: rf_rate * 1000 // millisekundlar
  });

  // Ma'lumotlarni tayyorlash
  const preparedData = useMemo(
    () => prepareData(isSuccess ? (data as unknown as any[]) : []),
    [isSuccess, data]
  );

  return {
    data: preparedData,
    isSuccess,
    isLoading: isLoading,
    ...rest
  };
};

export default useItemData;
