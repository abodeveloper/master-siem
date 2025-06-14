import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { useEffect, useState } from 'react';

interface Props {
  time_from: string | number;
  time_till: string | number;
}

const useProtocolAnalysis = ({ time_from, time_till }: Props) => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'nmap_v2.protocol_analysis',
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

  useEffect(() => {
    if (!data) return;

    const cleaned = Array.isArray(data)
      ? data.map((item) => ({
          name: get(item, 'service', ''),
          value: get(item, 'count', 0)
        }))
      : [];

    setResultData(cleaned);
  }, [data]);

  return {
    data: resultData,
    isSuccess,
    isLoading
  };
};

export default useProtocolAnalysis;
