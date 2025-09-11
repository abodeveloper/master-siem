import { RiBarChartBoxLine } from '@remixicon/react';
import {
  Alert,
  Card,
  Col,
  DatePicker,
  Descriptions,
  Flex,
  Row,
  Space,
  Spin,
  Typography
} from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import PieChart from 'components/charts/pie/PieChart';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import dayjs, { Dayjs } from 'dayjs';
import { get } from 'lodash';
import CardWrapper from 'pages/monitoring/dashboard/_components/CardWrapper';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import styled from 'styled-components';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';

interface SummaryData {
  date: string;
  active_hosts_count: number;
  problem_severity_counts: {
    critical: number;
    medium: number;
    high: number;
  };
  average_severity_percent: number;
  closed_problems_count: number;
  closed_problems_percent: number;
}

const StyledPage = styled.div``;

const ResultCard = styled(Card)`
  margin-top: 24px;
`;

const InfoAlert = styled(Alert)`
  margin-top: 24px;
`;

const ExecutiveSummaryPage: React.FC = () => {
  const { t } = useTranslation();
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  // 🟢 Boshlang‘ich qiymat bugungi sana
  const today = dayjs().format('YYYY-MM-DD');
  const [selectedDate, setSelectedDate] = useState<string>(today);

  const { data, isLoading, isError, isFetching, error } = useQuery<SummaryData>(
    ['executive-summary', selectedDate],
    () =>
      ApiService.AnyRequest('chart.daily_security_status_summary', {
        date: selectedDate
      }),
    {
      enabled: !!selectedDate
    }
  );

  const handleDateChange = (date: Dayjs | null) => {
    if (date) {
      setSelectedDate(dayjs(date).format('YYYY-MM-DD'));
    } else {
      setSelectedDate(null);
    }
  };

  const chartData = [
    { name: t('Critical'), value: get(data, 'problem_severity_counts.critical', 0) },
    { name: t('High'), value: get(data, 'problem_severity_counts.high', 0) },
    { name: t('Medium'), value: get(data, 'problem_severity_counts.medium', 0) }
  ];

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Executive summary')}</CustomTitle>
            <Flex gap="middle">
              <Space align="center">
                <Typography.Text strong>Select date:</Typography.Text>
                <DatePicker
                  value={selectedDate ? dayjs(selectedDate) : null}
                  onChange={handleDateChange}
                  disabledDate={(current) => current && current > dayjs().endOf('day')}
                />
              </Space>
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>

        <Col span={24}>
          {isLoading || isFetching ? (
            <div
              style={{
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
              <Spin tip={t('Loading')} size="large"></Spin>
            </div>
          ) : isError ? (
            <InfoAlert message={get(error, 'message')} type="error" showIcon />
          ) : data ? (
            <>
              <ResultCard title={t('Daily Security Summary')}>
                <Descriptions column={2} bordered>
                  <Descriptions.Item label={t('Date')}>{data.date}</Descriptions.Item>
                  <Descriptions.Item label={t('Active Hosts')}>
                    {data.active_hosts_count}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Critical Problems')}>
                    {data.problem_severity_counts.critical}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('High Problems')}>
                    {data.problem_severity_counts.high}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Medium Problems')}>
                    {data.problem_severity_counts.medium}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Average Severity Percent')}>
                    {data.average_severity_percent}%
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Closed Problems Count')}>
                    {data.closed_problems_count}
                  </Descriptions.Item>
                  <Descriptions.Item label={t('Closed Problems Percent')}>
                    {data.closed_problems_percent}%
                  </Descriptions.Item>
                </Descriptions>
              </ResultCard>
              <CardWrapper
                style={{ height: '400px', marginTop: '24px' }}
                title={t('Problems by severity')}
                icon={<RiBarChartBoxLine className="icon" />}
                loading={isLoading}>
                <PieChart data={chartData} type="basic" sizeType="full" />
              </CardWrapper>
            </>
          ) : null}
        </Col>
      </Row>
    </StyledPage>
  );
};

export default ExecutiveSummaryPage;
