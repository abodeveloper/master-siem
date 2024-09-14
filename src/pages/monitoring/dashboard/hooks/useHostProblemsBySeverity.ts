import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

// Helper function to get the count of a specific problem type
const getCount = (name: string, arr: any[]) => {
  const findItem = arr.find((item) => item.name === name);
  return Number(get(findItem, 'cnt', 0));
};

// Prepare the data for the chart
const prepareData = (data: any[], t: (key: string) => string) => {
  const output = [
    {
      name: t('Not classfield'),
      count: getCount('not_classfield', data)
    },
    {
      name: t('Information'),
      count: getCount('information', data)
    },
    {
      name: t('Warning'),
      count: getCount('warning', data)
    },
    {
      name: t('Average'),
      count: getCount('average', data)
    },
    {
      name: t('High'),
      count: getCount('high', data)
    },
    {
      name: t('Disaster'),
      count: getCount('disaster', data)
    }
  ];

  return output;
};

// Custom hook to fetch and prepare data for host problems by severity
const useHostProblemsBySeverity = () => {
  const { t } = useTranslation();
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'chart.host_problems_by_severity',
    params: {}
  });

  // Prepare data using useMemo to avoid unnecessary recalculations
  const preparedData = useMemo(
    () => prepareData(isSuccess ? (data as unknown as any[]) : [], t),
    [isSuccess, data, t]
  );

  return {
    data: preparedData,
    isSuccess,
    isLoading
  };
};

export default useHostProblemsBySeverity;
