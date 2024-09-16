import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const getCount = (name: string, arr: any[]) => {
  const findItem = arr.find((item) => item.name === name);
  return Number(get(findItem, 'cnt', 0));
};

// Prepare the data for the chart
const prepareData = (data: any[], t: (key: string) => string) => {
  const output = [
    {
      name: t('Unknown'),
      count: getCount('unknown', data)
    },
    {
      name: t('Unavailable'),
      count: getCount('unavailable', data)
    },
    {
      name: t('Available'),
      count: getCount('available', data)
    }
  ];

  return output;
};

const useTopHostsByProblems = () => {
  const { t } = useTranslation();
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'chart.host_by_problems',
    params: { limit: 10 }
  });

  const preparedData = useMemo(
    () => prepareData(isSuccess ? (data as unknown as any[]) : [], t),
    [isSuccess, data, t]
  );

  return {
    data: data,
    isSuccess,
    isLoading
  };
};

export default useTopHostsByProblems;
