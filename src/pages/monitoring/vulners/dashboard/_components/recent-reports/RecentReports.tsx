import { RiAlertLine, RiFlowChart, RiServerLine } from '@remixicon/react';
import { Col, Flex, Row, Skeleton } from 'antd';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import useVulnersOverview from '../../hooks/useVulnersOverview';
import CardWrapper from '../CardWrapper';
import CountCard from './components/CountCard';
import ReportChart from './components/ReportChart';
import { useNavigate } from 'react-router-dom';

interface PropsInterface {
  rangeFields: {
    time_from: string | number;
    time_till: string | number;
  };
}

const RecentReports: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const { data, isLoading } = useVulnersOverview(rangeFields);

  return (
    <CardWrapper
      title={t('Overview', { ns: 'monitoring' })}
      description={t('Overview of recent reports', { ns: 'monitoring' })}
      loading={false}>
      <Flex vertical gap={20}>
        <Row gutter={[16, 16]}>
          <Col span={8}>
            <CountCard
              dotColor={'#924FE8'}
              title={t('Total hosts', { ns: 'monitoring' })}
              count={get(data, 'total_hosts', 0)}
              scan_count={get(data, 'host_from_last_scan', 0)}
              icon={<RiServerLine />}
              loading={isLoading}
              onClick={() => {
                navigate('/monitoring/hosts');
              }}
            />
          </Col>
          <Col span={8}>
            <CountCard
              dotColor={'#F48E2F'}
              title={t('Open Ports', { ns: 'monitoring' })}
              count={get(data, 'open_port', 0)}
              scan_count={get(data, 'open_port_from_last_scan', 0)}
              icon={<RiFlowChart />}
              loading={isLoading}
              onClick={() => {
                navigate('/monitoring/vulners/vulner-hosts');
              }}
            />
          </Col>
          <Col span={8}>
            <CountCard
              dotColor={'#E6483D'}
              title={t('Vulnerabilities', { ns: 'monitoring' })}
              count={get(data, 'vulnerabilities', 0)}
              scan_count={get(data, 'vulnerabilities_from_last_scan', 0)}
              icon={<RiAlertLine />}
              loading={isLoading}
              onClick={() => {
                navigate('/monitoring/vulners/cves');
              }}
            />
          </Col>
        </Row>
        <Flex>
          {isLoading ? (
            <Skeleton.Input active size="small" block style={{ height: '400px' }} />
          ) : (
            <>
              <ReportChart rangeFields={rangeFields} />
            </>
          )}
        </Flex>
      </Flex>
    </CardWrapper>
  );
};

export default RecentReports;