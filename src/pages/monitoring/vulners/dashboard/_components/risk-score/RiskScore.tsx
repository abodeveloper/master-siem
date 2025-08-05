import { useTranslation } from 'react-i18next';
import useRiskScore from '../../hooks/useRiskScore';
import CardWrapper from '../CardWrapper';
import ProgressList from './components/ProgressList';

interface PropsInterface {
  rangeFields: {
    time_from: string | number;
    time_till: string | number;
  };
}

const RiskScore: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();
  const { data, isLoading } = useRiskScore(rangeFields);

  return (
    <CardWrapper
      title={t('Risk Score')}
      description={t('Overall security risk assessment')}
      loading={isLoading}>
      <ProgressList data={data} />
    </CardWrapper>
  );
};

export default RiskScore;
