import useOptions from 'hooks/api/useOptions';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface Props {
  time_from: string | number;
  time_till: string | number;
}

const useRiskScore = ({ time_from, time_till }: Props) => {
  const { t } = useTranslation();

  const {
    data,
    isSuccess,
    loading: isLoading
  } = useOptions({
    method: 'nmap_v2.risk_score',
    params: {
      limit: 100,
      timestamp_from: time_from,
      timestamp_till: time_till
    }
  });

  const [resultData, setResultData] = useState<any[]>([]);

  useEffect(() => {
    if (!data) return;

    const getRiskMeta = (score: number) => {
      if (score === 0) {
        return { name: t('None'), color: '#9DC3E6' };
      }
      if (score > 0 && score <= 39.9) {
        return { name: t('Low'), color: '#FFFF66' };
      }
      if (score > 39.9 && score <= 69.9) {
        return { name: t('Medium'), color: '#FEC002' };
      }
      if (score > 69.9 && score <= 89.9) {
        return { name: t('High'), color: '#FF6600' };
      }
      if (score > 89.9) {
        return { name: t('Critical'), color: '#FE0100' };
      }
      return { name: t('Unknown'), color: '#C8C8C8' };
    };

    const cleaned = Array.isArray(data)
      ? data.map((item) => {
          const score = item?.risk_score || 0;
          const meta = getRiskMeta(score);

          return {
            title: item?.host || '',
            total: 100,
            current: score,
            color: meta.color,
            name: meta.name
          };
        })
      : [];

    setResultData(cleaned);
  }, [data, t]);

  return {
    data: resultData,
    isSuccess,
    isLoading
  };
};

export default useRiskScore;
