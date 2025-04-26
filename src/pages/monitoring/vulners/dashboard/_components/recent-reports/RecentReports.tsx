import { RiAlertLine, RiFlowChart, RiServerLine } from '@remixicon/react';
import { Col, Flex, Row, Skeleton } from 'antd';
import { useTranslation } from 'react-i18next';
import useOsFamilies from '../../hooks/useOsFamilies';
import CardWrapper from '../CardWrapper';
import CountCard from './components/CountCard';
import ReportChart from './components/ReportChart';

interface PropsInterface {
  rangeFields: {
    time_from: string;
    time_till: string;
  };
}

const RecentReports: React.FC<PropsInterface> = () => {
  const { t } = useTranslation();

  const { data, isLoading } = useOsFamilies();

  const chartData = Array.isArray(data)
    ? data.map((item: any) => ({
        value: item.count || 0,
        category: item.osfamily
      }))
    : [];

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
              count={128}
              icon={<RiServerLine />}
              loading={isLoading}
            />
          </Col>
          <Col span={8}>
            <CountCard
              dotColor={'#F48E2F'}
              title={t('Open Ports', { ns: 'monitoring' })}
              count={128}
              icon={<RiFlowChart />}
              loading={isLoading}
            />
          </Col>
          <Col span={8}>
            <CountCard
              dotColor={'#E6483D'}
              title={t('Vulnerabilities', { ns: 'monitoring' })}
              count={128}
              icon={<RiAlertLine />}
              loading={isLoading}
            />
          </Col>
        </Row>
        <Flex>
          {isLoading ? (
            <Skeleton.Input active size="small" block style={{ height: '400px' }} />
          ) : (
            <>
              <ReportChart />
            </>
          )}
        </Flex>
      </Flex>
    </CardWrapper>
  );
};

export default RecentReports;