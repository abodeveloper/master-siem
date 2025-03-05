import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import BackButton from 'components/molecules/back-button/BackButton';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { renderItemWithLoading } from 'utils/helper-return-tsx';

const StyledPage = styled.div``;

const AvailabilityReportGraphPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const { data, isLoading, ...rest } = useQuery(
    ['graph-data', id],
    () =>
      ApiService.AnyRequest('report.availability_chart', {
        triggerid: id
      }),
    {
      enabled: !!id
    }
  );

  const option = useMemo(() => {
    if (!data) return {};

    return {
      title: {
        text: `${data.trigger.description} (${data.trigger.year})`,
        left: 'center',
        textStyle: {
          //color: 'red',
          fontSize: 14
        }
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'shadow'
        }
      },
      grid: {
        top: '10%',
        left: '0%',
        right: '0%',
        bottom: '15%',
        containLabel: true
      },
      legend: {
        data: [t('OK (%)'), t('Problems (%)')],
        bottom: 0
      },
      xAxis: {
        type: 'category',
        axisTick: {
          alignWithLabel: true
        },
        data: data.data.map((entry) => `${entry.period.start}`),
        axisLabel: {
          rotate: 90
        }
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100,
        axisLabel: {
          formatter: '{value} %'
        }
      },
      series: [
        {
          name: t('OK (%)'),
          type: 'bar',
          stack: 'total',
          itemStyle: {
            color: '#91cc75'
          },
          data: data.data.map((entry) => entry.ok_percent)
        },
        {
          name: t('Problems (%)'),
          type: 'bar',
          stack: 'total',
          itemStyle: {
            color: '#ff7070'
          },
          data: data.data.map((entry) => entry.problem_percent)
        }
      ]
    };
  }, [data, t]);

  const BREADCRUMB_ITEMS = useMemo(
    () => [
      {
        title: (
          <>
            <RiDashboard3Fill />
            <span>{renderItemWithLoading(t('Reports', { ns: 'common' }), isLoading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/reports/availability-report'}>
            {t('Availability report', { ns: 'common' })}
          </NavLink>,
          isLoading
        )
      },
      {
        title: renderItemWithLoading(<>{get(data, 'trigger.description', '')}</>, isLoading)
      }
    ],
    [data, isLoading]
  );

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Availability report', { ns: 'monitoring' })}</CustomTitle>
            <BackButton />
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomReactEchart option={option} style={{ height: 450, width: '100%' }} />
        </Col>
      </Row>
    </StyledPage>
  );
};

export default AvailabilityReportGraphPage;
