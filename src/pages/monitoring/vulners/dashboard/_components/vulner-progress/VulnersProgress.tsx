import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useVulnerSeverity from '../../hooks/useVulnerSeverity';
import CardWrapper from '../CardWrapper';
import ProgressList from './components/ProgressList';

interface PropsInterface {
  rangeFields: {
    time_from: string;
    time_till: string;
  };
}

const VulnerProgress: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = useVulnerSeverity(rangeFields);

  const DATA = [
    {
      title: t('None'),
      total: get(data, 'none.total', 0),
      current: get(data, 'none.fixed', 0),
      percent: get(data, 'none.percent', 0),
      color: '#C8C8C8',
      onClick: () =>
        navigate(
          `/monitoring/vulners/cves?level=None&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
        )
    },
    {
      title: t('Low'),
      total: get(data, 'low.total', 0),
      current: get(data, 'low.fixed', 0),
      percent: get(data, 'low.percent', 0),
      color: '#4FCD5B',
      onClick: () =>
        navigate(
          `/monitoring/vulners/cves?level=Low&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
        )
    },
    {
      title: t('Medium'),
      total: get(data, 'medium.total', 0),
      current: get(data, 'medium.fixed',0 ),
      percent: get(data, 'medium.percent',0 ),
      color: '#F1DA63',
      onClick: () =>
        navigate(
          `/monitoring/vulners/cves?level=Medium&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
        )
    },
    {
      title: t('High'),
      total: get(data, 'high.total',0 ),
      current: get(data, 'high.fixed',0 ),
      percent: get(data, 'high.percent',0 ),
      color: '#F19F63',
      onClick: () =>
        navigate(
          `/monitoring/vulners/cves?level=High&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
        )
    },
    {
      title: t('Critical'),
      total: get(data, 'critical.total', 0),
      current: get(data, 'critical.fixed', 0),
      percent: get(data, 'critical.percent',0 ),
      color: '#F16363',
      onClick: () =>
        navigate(
          `/monitoring/vulners/cves?level=Critical&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
        )
    }
  ];

  return (
    <CardWrapper
      title={t('Risk Score', { ns: 'monitoring' })}
      description={t('Overall security risk assessment', { ns: 'monitoring' })}
      loading={isLoading}>
      <ProgressList data={DATA} />
    </CardWrapper>
  );
};

export default VulnerProgress;
