import useOptions from 'hooks/api/useOptions';
import { useEffect, useState } from 'react';
const useHostCharts = () => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'nmap.chart_hosts.get',
    params: {
      output: 'extend'
    }
  });

  const [resultData, setResultData] = useState<object>({});

  useEffect(() => {
    (async () => {
      const severityObject = data;

      setResultData(severityObject);
    })();
  }, [data]);

  return {
    data: resultData,
    isSuccess,
    isLoading
  };
};

export default useHostCharts;
