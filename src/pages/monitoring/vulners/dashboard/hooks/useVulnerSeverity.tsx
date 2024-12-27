import dayjs from 'dayjs';
import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { useEffect, useState } from 'react';

interface SeverityData {
  total: number;
  added: number;
  fixed: number;
}

interface SeverityObject {
  [key: string]: {
    total: number;
    percent: number;
    fixed: number;
    added: number;
  };
}

function createSeverityObject(data: { [key: string]: SeverityData }): SeverityObject {
  const totals = Object.values(data).reduce((acc, curr) => acc + curr.total, 0);

  const severity: SeverityObject = {};

  for (const key in data) {
    const { total, fixed, added } = data[key];
    const percent = totals === 0 ? 0 : Math.floor((total / totals) * 100);
    severity[key] = { total, percent, fixed, added };
  }

  return severity;
}

const useVulnerSeverity = (rangeDate?: { time_from: string; time_till: string }) => {
  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'nmap.host_cves.get',
    params: {
      output: 'extend',
      date_from: dayjs.unix(Number(get(rangeDate, 'time_from'))).format('YYYY-MM-DD'),
      date_to: dayjs.unix(Number(get(rangeDate, 'time_till'))).format('YYYY-MM-DD')
    }
  });

  const [resultData, setResultData] = useState<object>({});

  useEffect(() => {
    (async () => {
      const severityObject = createSeverityObject(data);

      setResultData(severityObject);
    })();
  }, [data, rangeDate]);

  return {
    data: resultData,
    isSuccess,
    isLoading
  };
};

export default useVulnerSeverity;
