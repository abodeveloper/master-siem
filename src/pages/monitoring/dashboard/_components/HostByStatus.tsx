import { RiPieChartLine } from '@remixicon/react';
import { t } from 'i18next';
import useHostByStatus from '../hooks/useHostByStatus';
import CardWrapper from './CardWrapper';
import DoughnutChart from 'components/charts/pie/DoughnutChart';

const HostByStatus = () => {
  const { data, isLoading } = useHostByStatus();

  const chartData = Array.isArray(data)
    ? data.map((item: any) => ({
        value: item.count || 0,
        name: item.name
      }))
    : [];

  return (
    <CardWrapper
      title={t('Availability of host interface', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <DoughnutChart data={chartData} type="half" />
    </CardWrapper>
  );
};

export default HostByStatus;
