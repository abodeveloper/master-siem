import { RiPieChartFill } from '@remixicon/react';
import CustomReactEChart from 'components/atoms/custom-react-echart/CustomReactEchart';
import { t } from 'i18next';
import useHostByStatus from '../hooks/useHostByStatus';
import CardWrapper from './CardWrapper';

const HostByStatus = () => {
  const { data, isLoading } = useHostByStatus();

  const chartData = Array.isArray(data)
    ? data.map((item: any) => ({
        value: item.count || 0,
        name: item.name
      }))
    : [];

  const option = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: 'Problems',
        type: 'pie',
        radius: '50%',
        data: chartData
      }
    ]
  };

  return (
    <CardWrapper
      title={t('Hosts by status', { ns: 'monitoring' })}
      icon={<RiPieChartFill className="icon" />}
      loading={isLoading}>
      <CustomReactEChart option={option} />
    </CardWrapper>
  );
};

export default HostByStatus;
