import { Flex } from 'antd';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import useVulnerSeverity from '../../hooks/useVulnerSeverity';
import CountsBox from './CountsBox';

interface PropsInterface {
  rangeFields: {
    time_from: string;
    time_till: string;
  };
}

const VulnerCounts: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data, isLoading } = useVulnerSeverity(rangeFields);

  return (
    <Flex align="center" justify="space-between" gap="20px">
      <CountsBox
        item={get(data, 'critical', {})}
        color={'#F16363'}
        name={t('Critical', { ns: 'monitoring' })}
        loading={isLoading}
        onClick={() =>
          navigate(
            `/monitoring/vulners/cves?level=Critical&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
          )
        }
      />
      <CountsBox
        item={get(data, 'high', {})}
        color={'#F19F63'}
        name={t('High', { ns: 'monitoring' })}
        loading={isLoading}
        onClick={() =>
          navigate(
            `/monitoring/vulners/cves?level=High&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
          )
        }
      />
      <CountsBox
        item={get(data, 'medium', {})}
        color={'#F1DA63'}
        name={t('Medium', { ns: 'monitoring' })}
        loading={isLoading}
        onClick={() =>
          navigate(
            `/monitoring/vulners/cves?level=Medium&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
          )
        }
      />
      <CountsBox
        item={get(data, 'low', {})}
        color={'#4FCD5B'}
        name={t('Low', { ns: 'monitoring' })}
        loading={isLoading}
        onClick={() =>
          navigate(
            `/monitoring/vulners/cves?level=Low&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
          )
        }
      />
      <CountsBox
        item={get(data, 'none', {})}
        color={'#C8C8C8'}
        name={t('None', { ns: 'monitoring' })}
        loading={isLoading}
        onClick={() =>
          navigate(
            `/monitoring/vulners/cves?level=None&time_from=${rangeFields.time_from}&time_till=${rangeFields.time_till}`
          )
        }
      />
    </Flex>
  );
};

export default VulnerCounts;
