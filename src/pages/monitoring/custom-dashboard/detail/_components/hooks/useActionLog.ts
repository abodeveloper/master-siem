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

interface UseHookResult {
  data: any[];
  isSuccess: boolean;
  isLoading: boolean;
}

const prepareData = (data: any[]): any[] => {
  return data;
};

const useActionLog = (widgetData: WidgetData): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // rf_rate'ni topish, default 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;

  const sort_triggers = fields.find((item: any) => item.name === 'sort_triggers')?.value || '4';
  const show_lines = fields.find((item: any) => item.name === 'show_lines')?.value || 25;

  // Parametrlar
  const params = {
    ...(sort_triggers && { sort_triggers }),
    ...(show_lines && { show_lines })
  };

  const {
    data = [],
    isLoading,
    isSuccess,
    ...rest
  } = useQuery({
    queryKey: ['action-log', params],
    queryFn: () => ApiService.AnyRequest('widget_actionlog.get', { ...(params || {}) }),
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

export default useActionLog;
