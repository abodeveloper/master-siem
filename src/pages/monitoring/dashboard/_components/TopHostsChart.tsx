import {
    RiBarChartBoxLine
} from '@remixicon/react';
import BarChart from 'components/charts/bar/BarChart';
import { t } from 'i18next';
import useTopHostsByProblems from '../hooks/useTopHostsByProblems';
import CardWrapper from './CardWrapper';

const TopHostsChart = () => {
  const { data, isLoading } = useTopHostsByProblems();

  const chartData = Array.isArray(data)
    ? data.map((item: any) => ({
        value: item.cnt || 0,
        category: item.name
      }))
    : [];

  return (
    <CardWrapper
      title={t('Top hosts by count of problems', { ns: 'monitoring' })}
      icon={<RiBarChartBoxLine className="icon" />}
      loading={isLoading}>
      <BarChart
        data={chartData}
        seriesName={t('Count of problems', { ns: 'monitoring' }) as string}
      />
    </CardWrapper>
  );
};

export default TopHostsChart;
