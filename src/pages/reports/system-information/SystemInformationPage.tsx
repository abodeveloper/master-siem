import { Col, Flex, Row, Tag, Typography } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';

const StyledPage = styled.div``;

const SystemInformationPage = () => {
  const { t } = useTranslation();

  const defaultFilters = {
    output: 'extend'
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['system-information'],
    queryFn: () => ApiService.AnyRequest('report.status', defaultFilters),
    select: (response) => {
      return response;
    }
  });

  const DATA = [
    {
      parameter: t('SIEM server is running', { ns: 'reports' }),
      value: (
        <>
          {get(data, 'status.is_running', false) ? (
            <Typography.Text type="success">{t('Yes')}</Typography.Text>
          ) : (
            <Typography.Text type="danger">{t('No')}</Typography.Text>
          )}
        </>
      ),
      details: <Typography.Text>{get(data, 'server_details', '')}</Typography.Text>
    },
    {
      parameter: (
        <NavLink to={'/configuration/hosts'}>
          {t('Number of hosts (enabled/disabled)', { ns: 'reports' })}
        </NavLink>
      ),
      value: <Typography.Text>{get(data, 'status.hosts_count', 0)}</Typography.Text>,
      details: (
        <>
          <Typography.Text type="success">
            {get(data, 'status.hosts_count_monitored', 0)}
          </Typography.Text>
          <span>{` / `}</span>
          <Typography.Text type="danger">
            {get(data, 'status.hosts_count_not_monitored', 0)}
          </Typography.Text>
        </>
      )
    },
    {
      parameter: (
        <NavLink to={'/configuration/templates'}>
          {t('Number of templates', { ns: 'reports' })}
        </NavLink>
      ),
      value: <Typography.Text>{get(data, 'status.hosts_count_template', 0)}</Typography.Text>,
      details: <></>
    },
    {
      parameter: t('Number of items (enabled/disabled/not supported)', { ns: 'reports' }),
      value: <Typography.Text>{get(data, 'status.items_count', 0)}</Typography.Text>,
      details: (
        <>
          <Typography.Text type="success">
            {get(data, 'status.items_count_monitored', 0)}
          </Typography.Text>
          <span>{` / `}</span>
          <Typography.Text type="danger">
            {get(data, 'status.items_count_disabled', 0)}
          </Typography.Text>
          <span>{` / `}</span>
          <Typography.Text type="success">
            {get(data, 'status.items_count_not_supported', 0)}
          </Typography.Text>
        </>
      )
    },
    {
      parameter: t('Number of triggers (enabled/disabled [problem/ok])', { ns: 'reports' }),
      value: <Typography.Text>{get(data, 'status.triggers_count', 0)}</Typography.Text>,
      details: (
        <>
          <Typography.Text>{get(data, 'status.triggers_count_enabled', 0)}</Typography.Text>
          <span>{` / `}</span>
          <Typography.Text>{get(data, 'status.triggers_count_disabled', 0)}</Typography.Text>
          <span>{` [ `}</span>
          <Typography.Text type="success">
            {get(data, 'status.triggers_count_on', 0)}
          </Typography.Text>
          <span>{` / `}</span>
          <Typography.Text type="danger">
            {get(data, 'status.triggers_count_off', 0)}
          </Typography.Text>
          <span>{` ] `}</span>
        </>
      )
    },
    {
      parameter: (
        <NavLink to={'/administration/users'}>
          {t('Number of users (online)', { ns: 'reports' })}
        </NavLink>
      ),
      value: <Typography.Text>{get(data, 'status.users_count', 0)}</Typography.Text>,
      details: <Typography.Text> {get(data, 'status.users_online', 0)}</Typography.Text>
    },
    {
      parameter: t('Required server performance, new values per second', { ns: 'reports' }),
      value: <Typography.Text>{get(data, 'status.vps_total', 0).toFixed(2)}</Typography.Text>,
      details: <></>
    },
    {
      parameter: t('High availability cluster', { ns: 'reports' }),
      value: (
        <>
          {get(data, 'ha_cluster_enabled', false) ? (
            <Typography.Text type="success">{t('Enabled')}</Typography.Text>
          ) : (
            <Typography.Text type="danger">{t('Disabled')}</Typography.Text>
          )}
        </>
      ),
      details: <></>
    }
  ];

  const DATA_COLUMNS = [
    {
      title: t('Parameter', { ns: 'reports' }),
      dataIndex: 'parameter'
    },
    {
      title: t('Value', { ns: 'reports' }),
      dataIndex: 'value'
    },
    {
      title: t('Details', { ns: 'reports' }),
      dataIndex: 'details'
    }
  ];

  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('System Information', { ns: 'reports' })}</CustomTitle>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'value'}
            columns={DATA_COLUMNS}
            dataSource={DATA}
            loading={isLoading || isRefetching}
            showNumbers={false}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

export default SystemInformationPage;
