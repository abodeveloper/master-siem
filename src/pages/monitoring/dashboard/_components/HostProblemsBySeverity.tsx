import { RiPieChartLine } from '@remixicon/react';
import DoughnutChart from 'components/charts/pie/DoughnutChart';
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
      <DoughnutChart data={chartData} />
    </CardWrapper>
  );
};

export default HostProblemsBySeverity;
