import ApiService from 'api/ApiService';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useQuery } from 'react-query';

interface WidgetData {
  fields: {
    value: string;
    name: string;
    type: string;
  }[];
}

interface RangeDate {
  time_from: string;
  time_till: string;
}

interface UseHookResult {
  data: any[];
  isSuccess: boolean;
  isLoading: boolean;
}

const prepareData = (data: any[]): any[] => {
  return data;
};

const useGraphClassic = (widgetData: WidgetData, rangeDate?: RangeDate): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // rf_rate'ni topish, default 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;
  const graphid = fields.find((item) => item.name === 'graphid')?.value;

  // Parametrlar
  const params = {
    output: 'extend',
    ...(graphid && { graphid }),
    ...(rangeDate && { time_from: rangeDate.time_from, time_till: rangeDate.time_till })
  };

  const {
    data = [],
    isLoading,
    isRefetching,
    isSuccess,
    ...rest
  } = useQuery({
    queryKey: ['graph-data', params],
    queryFn: () => ApiService.AnyRequest('graph.get_full', { ...(params || {}) }),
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
    isLoading,
    ...rest
  };
};

export default useGraphClassic;
