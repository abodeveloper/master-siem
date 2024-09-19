import { RiPieChartLine } from '@remixicon/react';
import PieChart from 'components/charts/pie/PieChart';
import { t } from 'i18next';
import useHostProblemsBySeverity from '../hooks/useHostProblemsBySeverity';
import CardWrapper from './CardWrapper';

const HostProblemsBySeverity = () => {
  const { data, isLoading } = useHostProblemsBySeverity();

  const chartData = Array.isArray(data)
    ? data.map((item: any) => ({
        value: item.count || 0,
        name: item.name
      }))
    : [];

  return (
    <CardWrapper
      title={t('Problems by severity', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <PieChart data={chartData} type="doughnut" sizeType="full" />
    </CardWrapper>
  );
};

export default HostProblemsBySeverity;
