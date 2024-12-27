import { RiPieChartLine } from '@remixicon/react';
import PieChart from 'components/charts/pie/PieChart';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import CardWrapper from './CardWrapper';
import useVulnerSeverity from '../hooks/useVulnerSeverity';

interface PropsInterface {
  rangeFields: {
    time_from: string;
    time_till: string;
  };
}

const HostCVEBySeverity: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useVulnerSeverity(rangeFields);

  const prepareData = useMemo(
    () => [
      {
        name: t('Critical', { ns: 'monitoring' }),
        ...get(data, 'critical', {})
      },
      {
        name: t('High', { ns: 'monitoring' }),
        ...get(data, 'high', {})
      },
      {
        name: t('Medium', { ns: 'monitoring' }),
        ...get(data, 'medium', {})
      },
      {
        name: t('Low', { ns: 'monitoring' }),
        ...get(data, 'low', {})
      },
      {
        name: t('None', { ns: 'monitoring' }),
        ...get(data, 'none', {})
      }
    ],
    [data, t]
  );

  const chartData = Array.isArray(prepareData)
    ? prepareData.map((item: any) => ({
        value: item.total || 0,
        name: item.name
      }))
    : [];

  return (
    <CardWrapper
      title={t('CVE counts by severity', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <PieChart data={chartData} type="doughnut" sizeType="full" />
    </CardWrapper>
  );
};

export default HostCVEBySeverity;
