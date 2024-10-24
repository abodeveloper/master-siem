import ApiService from 'api/ApiService';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useQuery } from 'react-query';

interface WidgetData {
  fields: {
    value: string;
    name: string;
    type: string;
  }[];
}

interface UseHookResult {
  data: any[];
  isSuccess: boolean;
  isLoading: boolean;
}

const prepareData = (data: any[]): any[] => {
  return data;
};

const useHostAvailability = (widgetData: WidgetData): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // rf_rate'ni topish, default 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;
  const maintenance = fields.find((item) => item.name === 'maintenance')?.value || 0;

  const groupids = fields.filter((item) => item.name === 'groupids').map((item) => item.value);
  const interface_type = fields
    .filter((item) => item.name === 'interface_type')
    .map((item) => Number(item.value));

  // Parametrlar
  const params = {
    ...(!isEmpty(groupids) && { groupids }),
    ...(!isEmpty(interface_type) && { interface_type }),
    ...(maintenance && { maintenance })
  };

  const {
    data = [],
    isLoading,
    isSuccess,
    ...rest
  } = useQuery({
    queryKey: ['host-avalibility', params],
    queryFn: () => ApiService.AnyRequest('widget_host_avail.get', { ...(params || {}) }),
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

export default useHostAvailability;
