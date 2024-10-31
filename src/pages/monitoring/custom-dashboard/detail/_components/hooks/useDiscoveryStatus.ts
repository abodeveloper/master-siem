import ApiService from 'api/ApiService';
import { get } from 'lodash';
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

const useDiscoveryStatus = (widgetData: WidgetData): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // rf_rate'ni topish, default 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;
  const url = fields.find((item) => item.name === 'url')?.value || '';

  // Parametrlar
  const params = {
    ...(url && { url })
  };

  const {
    data = [],
    isLoading,
    isRefetching,
    isSuccess,
    ...rest
  } = useQuery({
    queryKey: ['url', params],
    queryFn: () => ApiService.AnyRequest('widget_discovery.get', { ...(params || {}) }),
    select: (response: any) => {
      if (Array.isArray(response) || (typeof response === 'object' && response !== null)) {
        return response;
      }
      return [];
    },
    refetchInterval: rf_rate * 1000 // millisekundlar
  });

  return {
    data: data,
    isSuccess,
    isLoading: isLoading || isRefetching,
    ...rest
  };
};

export default useDiscoveryStatus;
