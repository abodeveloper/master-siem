import { RiPieChartLine } from '@remixicon/react';
import PieChart from 'components/charts/pie/PieChart';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import CardWrapper from './CardWrapper';

interface PropsInterface {
  data: any;
  isLoading?: boolean;
}

const HostServicesState: React.FC<PropsInterface> = ({ data, isLoading = false }) => {
  const { t } = useTranslation();

  const prepareData = useMemo(() => {
    return (data || []).map((item: any) => ({
      name: get(item, 'state', 0),
      value: get(item, 'count', 0)
    }));
  }, [data, t]);

  const chartData = Array.isArray(prepareData)
    ? prepareData.map((item: any) => ({
        value: item.value || 0,
        name: item.name
      }))
    : [];

  return (
    <CardWrapper
      title={t('Host services state', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <PieChart data={chartData} type="doughnut" sizeType="full" />
    </CardWrapper>
  );
};

export default HostServicesState;
