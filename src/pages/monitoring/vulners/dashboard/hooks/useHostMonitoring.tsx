import useOptions from 'hooks/api/useOptions';
import { useEffect, useState } from 'react';

interface Props {
  time_from: string | number;
  time_till: string | number;
}

const useHostMonitoring = ({ time_from, time_till }: Props) => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'nmap_v2.host_monitoring',
    params: {
      limit: 10,
      timestamp_from: time_from,
      timestamp_till: time_till
    }
  });

  const [resultData, setResultData] = useState<any>({});

  useEffect(() => {
    (async () => {
      const DATA = data;

      setResultData(DATA);
    })();
  }, [data]);

  return {
    data: resultData,
    isSuccess,
    isLoading
  };
};

export default useHostMonitoring;
