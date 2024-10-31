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

const useWebMonitoring = (widgetData: WidgetData): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // rf_rate'ni topish, default 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;

  const groupids = fields.filter((item) => item.name === 'groupids').map((item) => item.value);
  const exclude_groupids = fields
    .filter((item) => item.name === 'exclude_groupids')
    .map((item) => item.value);
  const hostids = fields.filter((item) => item.name === 'hostids').map((item) => item.value);
  const severities = fields.filter((item) => item.name === 'severities').map((item) => item.value);

  const maintenance = Number(fields.find((item: any) => item.name === 'maintenance')?.value);

  // Parametrlar
  const params = {
    ...(!isEmpty(groupids) && { groupids }),
    ...(!isEmpty(exclude_groupids) && { exclude_groupids }),
    ...(!isEmpty(hostids) && { hostids }),
    ...(!isEmpty(severities) && { severities }),
    ...(maintenance && { maintenance })
  };

  const {
    data = [],
    isLoading,
    isSuccess,
    ...rest
  } = useQuery({
    queryKey: ['web-monitoring', params],
    queryFn: () => ApiService.AnyRequest('widget_web.get', { ...(params || {}) }),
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

export default useWebMonitoring;
