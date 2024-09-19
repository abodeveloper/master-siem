import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Row } from 'antd';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import Counts from './_components/Counts';
import HostByStatus from './_components/HostByStatus';
import HostProblemsBySeverity from './_components/HostProblemsBySeverity';
import TopHostsByProblems from './_components/TopHostsByProblems';
import MapNetwork from './_components/MapNetwork';
import TopHostsChart from './_components/TopHostsChart';

const StyledPage = styled.div``;

const DashboardPage = () => {
  const { t } = useTranslation('monitoring');

  const options = {
    title: {
      text: 'ECharts misoli'
    },
    tooltip: {},
    xAxis: {
      data: ['Olma', 'Banan', 'Apelsin', 'Gilos', 'Uzum', 'Behi']
    },
    yAxis: {},
    series: [
      {
        name: 'Miqdori',
        type: 'bar',
        data: [5, 20, 36, 10, 10, 20]
      }
    ]
  };

  const BREADCRUMB_ITEMS = [
    {
      title: (
        <>
          <RiDashboard3Fill />
          <span>{t('Monitoring', { ns: 'common' })}</span>
        </>
      )
    },
    {
      title: <>{t('Dashboard', { ns: 'common' })}</>
    }
  ];

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Dashboard', { ns: 'monitoring' })}</CustomTitle>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <Counts />
            </Col>
            <Col span={12}>
              <HostProblemsBySeverity />
            </Col>
            <Col span={12}>
              <HostByStatus />
            </Col>
            <Col span={12}>
              <TopHostsByProblems />
            </Col>
            <Col span={12}>
              <TopHostsChart />
            </Col>
          </Row>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default DashboardPage;
