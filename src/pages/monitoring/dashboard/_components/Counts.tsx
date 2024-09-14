import { Col, Row } from 'antd';
import HostIcon from 'assets/images/dashboard-icons/host-icon.png';
import CountCard from 'components/molecules/count-card/CountCard';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { createSearchParams, useNavigate } from 'react-router-dom';
import useHostCounts from '../hooks/useHostCounts';

const Counts = () => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const { data, isLoading } = useHostCounts();

  return (
    <>
      <Row gutter={[16, 16]}>
        <Col span={4}>
          <CountCard
            title={t('Host', { ns: 'monitoring' })}
            count={get(data, 'host', 0)}
            icon={HostIcon}
            onClick={() => navigate('/monitoring/hosts')}
            loading={isLoading}
          />
        </Col>
        <Col span={4}>
          <CountCard
            title={t('Agent', { ns: 'monitoring' })}
            count={get(data, 'agent', 0)}
            icon={HostIcon}
            loading={isLoading}
            onClick={() =>
              navigate({
                pathname: '/monitoring/hosts',
                search: `?${createSearchParams({
                  type: '1'
                })}`
              })
            }
          />
        </Col>
        <Col span={4}>
          <CountCard
            title={t('SNMP', { ns: 'monitoring' })}
            count={get(data, 'snmp', 0)}
            icon={HostIcon}
            loading={isLoading}
            onClick={() =>
              navigate({
                pathname: '/monitoring/hosts',
                search: `?${createSearchParams({
                  type: '2'
                })}`
              })
            }
          />
        </Col>
        <Col span={4}>
          <CountCard
            title={t('IPMI', { ns: 'monitoring' })}
            count={get(data, 'ipmi', 0)}
            icon={HostIcon}
            loading={isLoading}
            onClick={() =>
              navigate({
                pathname: '/monitoring/hosts',
                search: `?${createSearchParams({
                  type: '3'
                })}`
              })
            }
          />
        </Col>
        <Col span={4}>
          <CountCard
            title={t('JMX', { ns: 'monitoring' })}
            count={get(data, 'jmx', 0)}
            icon={HostIcon}
            loading={isLoading}
            onClick={() =>
              navigate({
                pathname: '/monitoring/hosts',
                search: `?${createSearchParams({
                  type: '4'
                })}`
              })
            }
          />
        </Col>
        <Col span={4}>
          <CountCard
            title={t('Other', { ns: 'monitoring' })}
            count={get(data, 'other', 0)}
            icon={HostIcon}
            loading={isLoading}
            onClick={() => navigate('/monitoring/hosts')}
          />
        </Col>
      </Row>
    </>
  );
};

export default Counts;
