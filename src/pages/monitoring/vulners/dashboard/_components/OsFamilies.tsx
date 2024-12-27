import { RiPieChartLine } from '@remixicon/react';
import PieChart from 'components/charts/pie/PieChart';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useOsFamilies from '../hooks/useOsFamilies';
import CardWrapper from './CardWrapper';
import BarChart from 'components/charts/bar/BarChart';

interface PropsInterface {
  rangeFields: {
    time_from: string;
    time_till: string;
  };
}

const OsFamilies: React.FC<PropsInterface> = () => {
  const { t } = useTranslation();

  const { data, isLoading } = useOsFamilies();

  const chartData = Array.isArray(data)
    ? data.map((item: any) => ({
        value: item.count || 0,
        category: item.osfamily
      }))
    : [];

  return (
    <CardWrapper
      title={t('Os families', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <BarChart
        data={chartData}
        seriesName={t('Count of problems', { ns: 'monitoring' }) as string}
      />
    </CardWrapper>
  );
};

export default OsFamilies;
