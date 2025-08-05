import useOptions from 'hooks/api/useOptions';
import { useEffect, useState } from 'react';

interface Props {
  id: string | number | undefined;
}

const useHostTopology = ({ id}: Props) => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'nmap.view_host_topology',
    params: {
      id: id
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

export default useHostTopology;
