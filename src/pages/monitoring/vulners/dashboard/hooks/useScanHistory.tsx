import useOptions from 'hooks/api/useOptions';
import { useEffect, useState } from 'react';

interface Props {
    time_from: string | number;
    time_till: string | number;
}

const useScanHistory = ({ time_from, time_till }: Props) => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'nmap_v2.scan_history_and_trends',
    params: {
      timestamp_from: time_from,
      timestamp_till: time_till
    }
  });

  const [resultData, setResultData] = useState<typeof data>(data);

  useEffect(() => {
    if (data) {
      setResultData(data);
    }
  }, [data]);

  return {
    data: resultData,
    isSuccess,
    isLoading
  };
};

export default useScanHistory;
