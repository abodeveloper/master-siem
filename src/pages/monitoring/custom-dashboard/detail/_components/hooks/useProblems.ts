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

const useProblems = (widgetData: WidgetData): UseHookResult => {
  const fields = get(widgetData, 'fields', []);

  // rf_rate'ni topish, default 60 soniya
  const rf_rate = Number(fields.find((item) => item.name === 'rf_rate')?.value) || 60;

  const problem = fields.find((item) => item.name === 'problem')?.value;

  const groupids = fields.filter((item) => item.name === 'groupids').map((item) => item.value);
  const exclude_groupids = fields
    .filter((item) => item.name === 'exclude_groupids')
    .map((item) => item.value);
  const hostids = fields.filter((item) => item.name === 'hostids').map((item) => item.value);
  const severities = fields.filter((item) => item.name === 'severities').map((item) => item.value);

  // Parametrlar
  const params = {
    output: 'extend',
    selectHosts: 'extend',
    selectTags: 'extend',
    selectInheritedTags: 'extend',
    ...(problem && { search: { name: problem } }),
    ...(!isEmpty(groupids) && { groupids }),
    ...(!isEmpty(exclude_groupids) && { exclude_groupids }),
    ...(!isEmpty(hostids) && { hostids }),
    ...(!isEmpty(severities) && { severities }),
    filter: {
      value: 1
    },
    sortfield: 'clock',
    sortorder: 'DESC'
  };

  const {
    data = [],
    isLoading,
    isRefetching,
    isSuccess,
    ...rest
  } = useQuery({
    queryKey: ['prolems', params],
    queryFn: () => ApiService.AnyRequest('event.get', { ...(params || {}) }),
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

export default useProblems;
