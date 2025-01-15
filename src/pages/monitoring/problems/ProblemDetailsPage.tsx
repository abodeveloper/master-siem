import { RiErrorWarningFill } from '@remixicon/react';
import { Col, Flex, Row, Tag, Tooltip, Typography } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { formatString } from 'utils/helper-return-tsx';
import { durationCounter, formatDateTime } from 'utils/time-formatter';
import { useDetailBreadcrumbItems } from './breadcrumbs/useDetailBreadcrumbItems';

const StyledPage = styled.div``;

const ProblemDetailsPage = () => {
  const { t } = useTranslation();
  const { eventID } = useParams();

  const params = {
    output: 'extend',
    eventids: eventID,
    selectTags: 'extend',
    selectHosts: 'extend'
  };

  const {
    data: itemData = [],
    isLoading,
    isError,
    isSuccess,
    ...rest
  } = useQuery(
    ['item-data', params],
    () => ApiService.AnyRequest('event.get', { ...(params || {}) }),
    {
      select: (response: any) => {
        if (Array.isArray(response)) {
          return response[0];
        } else {
          return response[0];
        }
      },
      enabled: !!eventID
    }
  );

  const BREADCRUMB_ITEMS = useDetailBreadcrumbItems({
    data: itemData,
    loading: isLoading
  });

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Event details', { ns: 'monitoring' })}</CustomTitle>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={12}>
          <TriggerDetails triggerid={get(itemData, 'objectid')} />
        </Col>
        <Col span={12}>
          <EventDetails data={itemData} isLoading={isLoading} />
        </Col>
        <Col span={24}>
          <Actions
            triggerid={get(itemData, 'objectid')}
            eventid={get(itemData, 'eventid')}
            hostid={get(itemData, 'hosts[0].hostid')}
          />
        </Col>
        <Col span={24}>
          <EventList
            triggerid={get(itemData, 'objectid')}
            hostid={get(itemData, 'hosts[0].hostid')}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

export default ProblemDetailsPage;

const TriggerDetails = ({ triggerid }: { triggerid: string }) => {
  const { t } = useTranslation();

  const { data, isLoading, isError, isSuccess, ...rest } = useQuery(
    ['trigger-data', triggerid],
    () =>
      ApiService.AnyRequest('trigger.get', {
        triggerids: triggerid,
        selectHosts: 'extend',
        expandExpression: true
      }),
    {
      select: (response: any) => {
        if (Array.isArray(response)) {
          return response[0];
        } else {
          return response[0];
        }
      },
      enabled: !!triggerid
    }
  );

  const DATA = [
    {
      parameter: t('Host', { ns: 'monitoring' }),
      details: <Typography.Text>{get(data, 'hosts[0].name', '')}</Typography.Text>
    },
    {
      parameter: t('Trigger', { ns: 'monitoring' }),
      details: <Typography.Text>{get(data, 'description', '')}</Typography.Text>
    },
    {
      parameter: t('Severity', { ns: 'monitoring' }),
      details: <SeverityTag severity={get(data, 'priority')} />
    },
    {
      parameter: t('Problem expression', { ns: 'monitoring' }),
      details: <Typography.Text>{get(data, 'expression', '')}</Typography.Text>
    },
    {
      parameter: t('Recovery expression', { ns: 'monitoring' }),
      details: <Typography.Text>{get(data, 'recovery_expression', '')}</Typography.Text>
    },
    {
      parameter: t('Allow manual close', { ns: 'monitoring' }),
      details: (
        <>
          {get(data, 'manual_close', '1') == '0' ? (
            <Typography.Text type="success">{t('Yes')}</Typography.Text>
          ) : (
            <Typography.Text type="danger">{t('No')}</Typography.Text>
          )}
        </>
      )
    },
    {
      parameter: t('Enabled', { ns: 'monitoring' }),
      details: (
        <>
          {get(data, 'status', '1') == '0' ? (
            <Typography.Text type="success">{t('Yes')}</Typography.Text>
          ) : (
            <Typography.Text type="danger">{t('No')}</Typography.Text>
          )}
        </>
      )
    }
  ];

  const DATA_COLUMNS = [
    {
      title: t('', { ns: 'monitoring' }),
      dataIndex: 'parameter'
    },
    {
      title: t('', { ns: 'monitoring' }),
      dataIndex: 'details'
    }
  ];

  return (
    <StyledPage>
      <Row gutter={[10, 5]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <Typography.Title level={5}>
              {t('Trigger details', { ns: 'monitoring' })}
            </Typography.Title>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomDataTable
            rowKey={'parameter'}
            columns={DATA_COLUMNS}
            dataSource={DATA}
            loading={isLoading}
            showNumbers={false}
            showHeader={false}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

const EventDetails = ({ data, isLoading }: { data: any; isLoading?: boolean }) => {
  const { t } = useTranslation();

  const DATA = [
    {
      parameter: t('Event', { ns: 'monitoring' }),
      details: <Typography.Text>{get(data, 'name', '')}</Typography.Text>
    },
    {
      parameter: t('Operational data', { ns: 'monitoring' }),
      details: <Typography.Text>{get(data, 'opdata', '')}</Typography.Text>
    },
    {
      parameter: t('Severity', { ns: 'monitoring' }),
      details: <SeverityTag severity={get(data, 'severity')} />
    },
    {
      parameter: t('Time', { ns: 'monitoring' }),
      details: <Typography.Text>{formatDateTime(get(data, 'clock', ''))}</Typography.Text>
    },
    {
      parameter: t('Tags', { ns: 'monitoring' }),
      details: (
        <Typography.Text>
          {get(data, 'tags', [])?.map((item: any, index: number) => (
            <Tag key={index} style={{ marginBottom: '5px' }}>
              {item.tag}: {item.value}
            </Tag>
          ))}
        </Typography.Text>
      )
    },
    {
      parameter: t('Description', { ns: 'monitoring' }),
      details: <Typography.Text>{get(data, 'description', '')}</Typography.Text>
    }
  ];

  const DATA_COLUMNS = [
    {
      title: t('', { ns: 'monitoring' }),
      dataIndex: 'parameter'
    },
    {
      title: t('', { ns: 'monitoring' }),
      dataIndex: 'details'
    }
  ];

  return (
    <StyledPage>
      <Row gutter={[10, 5]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <Typography.Title level={5}>
              {t('Event details', { ns: 'monitoring' })}
            </Typography.Title>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomDataTable
            rowKey={'parameter'}
            columns={DATA_COLUMNS}
            dataSource={DATA}
            loading={isLoading}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

const Actions = ({
  triggerid,
  eventid,
  hostid
}: {
  triggerid: string;
  eventid: string;
  hostid: string;
}) => {
  const { t } = useTranslation();

  const { data, isLoading, isError, isSuccess, ...rest } = useQuery(
    ['actions-data', { triggerid, hostid }],
    () =>
      ApiService.AnyRequest('alert.get', {
        eventids: eventid,
        objectids: triggerid,
        hostids: hostid,
        selectHosts: 'extend',
        selectMediatypes: 'extend',
        selectUsers: 'extend'
      }),
    {
      enabled: !!triggerid && !!hostid
    }
  );

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Time', { ns: 'monitoring' }),
        dataIndex: 'clock',
        render: (clock: string) => <>{formatDateTime(clock)}</>
      },

      {
        title: t('User / Recipient', { ns: 'monitoring' }),
        dataIndex: 'users',
        render: (users: any[]) => <>{get(users[0], 'username')}</>
      },
      {
        title: t('Media type', { ns: 'monitoring' }),
        dataIndex: ['mediatypes'],
        render: (value: any[]) => <>{get(value[0], 'name')}</>
      },
      {
        title: t('Message / Command', { ns: 'reports' }),
        dataIndex: 'message',
        render: (message: string, row: object) => {
          return <Typography.Text>{formatString(message)}</Typography.Text>;
        }
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status: string) => {
          switch (status) {
            case '0':
              return <Tag color="success">{t('Message not sent', { ns: 'monitoring' })}</Tag>;
            case '1':
              return <Tag color="success">{t('Message sent', { ns: 'monitoring' })}</Tag>;
            case '2':
              return (
                <Tag color="error">
                  {t('Failed after a number of retries', { ns: 'monitoring' })}
                </Tag>
              );
            case '3':
              return (
                <Tag color="success">
                  {t('New alert is not yet processed by alert manager', { ns: 'monitoring' })}
                </Tag>
              );
          }
        }
      },
      {
        title: t('Info', { ns: 'monitoring' }),
        dataIndex: 'error',
        render: (error: string) => (
          <>
            {error && (
              <Tooltip title={error} color={'red'}>
                <RiErrorWarningFill color="red" />
              </Tooltip>
            )}
          </>
        )
      }
    ],
    [data]
  );

  return (
    <StyledPage>
      <Row gutter={[10, 5]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <Typography.Title level={5}>{t('Actions', { ns: 'monitoring' })}</Typography.Title>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomDataTable
            rowKey={'actionid'}
            columns={DATA_COLUMNS}
            dataSource={data}
            loading={isLoading}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

const EventList = ({ triggerid, hostid }: { triggerid: string; hostid: string }) => {
  const { t } = useTranslation();

  const { data, isLoading, isError, isSuccess, ...rest } = useQuery(
    ['events-data', { triggerid, hostid }],
    () =>
      ApiService.AnyRequest('event.get', {
        objectids: triggerid,
        hostids: hostid,
        selectHosts: 'extend',
        limit: 20,
        sortorder: 'clock'
      }),
    {
      enabled: !!triggerid && !!hostid
    }
  );

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Time', { ns: 'monitoring' }),
        dataIndex: 'clock',
        render: (clock: string, row: object) => (
          <NavLink to={`/monitoring/problems/${get(row, 'eventid')}`}>
            {formatDateTime(clock)}
          </NavLink>
        )
      },
      {
        title: t('Duration', { ns: 'monitoring' }),
        dataIndex: 'clock',
        render: (clock) => <>{durationCounter(clock)}</>
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'value',
        render: (value: string) => {
          switch (value) {
            case '0':
              return <Typography.Text>OK</Typography.Text>;
            case '1':
              return <Typography.Text type="danger">PROBLEM</Typography.Text>;
          }
        }
      }
    ],
    [data]
  );

  return (
    <StyledPage>
      <Row gutter={[10, 5]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <Typography.Title level={5}>
              {t('Event list [previous 20]', { ns: 'monitoring' })}
            </Typography.Title>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomDataTable
            rowKey={'eventid'}
            columns={DATA_COLUMNS}
            dataSource={data}
            loading={isLoading}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};
