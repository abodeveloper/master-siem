import type { MenuProps } from 'antd';
import { Col, Dropdown, Popover, Row, Table, Tag, Typography } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get, isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import CountUp from 'react-countup';
import { useTranslation } from 'react-i18next';
import { NavLink, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { durationCounter, formatDateTime } from 'utils/time-formatter';
import useProblemsBySeverity from '../hooks/useProblemsBySeverity';

interface PropsInterface {
  widgetData: {
    name: string;
    type: string;
    fields: {
      value: string;
      name: string;
      type: string;
    }[];
  };
}

const ProblemsBySeverity: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const fields = get(widgetData, 'fields', []);

  const show_type = fields.find((item) => item.name === 'show_type')?.value || 0;

  const severities = fields.filter((item) => item.name === 'severities').map((item) => item.value);

  const { data, isLoading } = useProblemsBySeverity(widgetData);

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Host groups', { ns: 'monitoring' }),
        dataIndex: 'name',
        width: '10%',
        render: (value: string, row: object) => (
          <NavLink
            to={{
              pathname: '/monitoring/problems',
              search: `?groupids=${JSON.stringify([get(row, 'groupid')])}`
            }}>
            {value}
          </NavLink>
        )
      },
      {
        title: t('Disaster', { ns: 'monitoring' }),
        dataIndex: ['stats', '5'],
        render: (value: object, item: object) => (
          <SeverityTag severity={'5'} data={value} item={item} />
        ),
        hidden: !severities.includes('5') && !isEmpty(severities)
      },
      {
        title: t('High', { ns: 'monitoring' }),
        dataIndex: ['stats', '4'],
        render: (value: object, item: object) => (
          <SeverityTag severity={'4'} data={value} item={item} />
        ),
        hidden: !severities.includes('4') && !isEmpty(severities)
      },
      {
        title: t('Average', { ns: 'monitoring' }),
        dataIndex: ['stats', '3'],
        render: (value: object, item: object) => (
          <SeverityTag severity={'3'} data={value} item={item} />
        ),
        hidden: !severities.includes('3') && !isEmpty(severities)
      },
      {
        title: t('Warning', { ns: 'monitoring' }),
        dataIndex: ['stats', '2'],
        render: (value: object, item: object) => (
          <SeverityTag severity={'2'} data={value} item={item} />
        ),
        hidden: !severities.includes('2') && !isEmpty(severities)
      },
      {
        title: t('Information', { ns: 'monitoring' }),
        dataIndex: ['stats', '1'],
        render: (value: object, item: object) => (
          <SeverityTag severity={'1'} data={value} item={item} />
        ),
        hidden: !severities.includes('1') && !isEmpty(severities)
      },
      {
        title: t('Not classified', { ns: 'monitoring' }),
        dataIndex: ['stats', '0'],
        render: (value: object, item: object) => (
          <SeverityTag severity={'0'} data={value} item={item} />
        ),
        hidden: !severities.includes('0') && !isEmpty(severities)
      }
    ],
    [widgetData]
  );

  const DATA = Object.values(get(data, 'groups', []));

  return (
    <>
      {show_type == 0 ? (
        <Table
          columns={DATA_COLUMNS}
          dataSource={isEmpty(DATA) ? [] : DATA}
          loading={isLoading}
          pagination={false}
        />
      ) : (
        <Row gutter={[10, 10]}>
          <Col span={8}>
            <SeverityCard severity="5" data={get(data, 'stats.5')} />
          </Col>
          <Col span={8}>
            <SeverityCard severity="4" data={get(data, 'stats.4')} />
          </Col>
          <Col span={8}>
            <SeverityCard severity="3" data={get(data, 'stats.3')} />
          </Col>
          <Col span={8}>
            <SeverityCard severity="2" data={get(data, 'stats.2')} />
          </Col>
          <Col span={8}>
            <SeverityCard severity="1" data={get(data, 'stats.1')} />
          </Col>
          <Col span={8}>
            <SeverityCard severity="0" data={get(data, 'stats.0')} />
          </Col>
        </Row>
      )}
    </>
  );
};

export default ProblemsBySeverity;

const SeverityTag = ({
  severity,
  data,
  item
}: {
  severity: string;
  data: object;
  item: object;
}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const count = get(data, 'count', 0);
  const problems = get(data, 'problems', []);

  const { severityColor } = useSeverityInfo({ severity });

  const PROBLEM_COLUMNS = useMemo(
    () => [
      {
        title: t('Time', { ns: 'monitoring' }),
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        render: (clock: string) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('Host', { ns: 'monitoring' }),
        dataIndex: 'host',
        render: (host: object) => {
          const items: MenuProps['items'] = [
            {
              label: <NavLink to={''}>{t('Inventory', { ns: 'monitoring' })}</NavLink>,
              key: '1-1'
            },
            {
              label: (
                <>
                  <NavLink
                    to={{
                      pathname: '/monitoring/latest-data',
                      search: `?hostids=${JSON.stringify([get(host, 'hostid')])}`
                    }}>
                    {t('Latest data', { ns: 'monitoring' })}
                  </NavLink>
                </>
              ),
              key: '1-2'
            },
            {
              label: (
                <>
                  <NavLink
                    to={{
                      pathname: '/monitoring/problems',
                      search: `?hostids=${JSON.stringify([get(host, 'hostid')])}`
                    }}>
                    {t('Problems', { ns: 'monitoring' })}
                  </NavLink>
                </>
              ),
              key: '1-3'
            },
            {
              label: <NavLink to={''}>{t('Graphs', { ns: 'monitoring' })}</NavLink>,
              key: '1-4'
            },
            {
              label: <NavLink to={''}>{t('Dashboards', { ns: 'monitoring' })}</NavLink>,
              key: '1-5'
            },
            {
              label: <NavLink to={''}>{t('Web', { ns: 'monitoring' })}</NavLink>,
              key: '1-6'
            },
            {
              label: (
                <NavLink to={`/monitoring/hosts/update/${get(host, 'hostid')}`}>
                  {t('Configuration', { ns: 'monitoring' })}
                </NavLink>
              ),
              key: '1-7'
            }
          ];
          return (
            <Dropdown menu={{ items }} trigger={['hover']}>
              <a>{get(host, 'host')}</a>
            </Dropdown>
          );
        }
      },
      {
        title: t('Problem', { ns: 'monitoring' }),
        dataIndex: 'name',
        key: 'name',
        render: (name: string) => <>{name}</>
      },
      {
        title: t('Duration', { ns: 'monitoring' }),
        dataIndex: 'clock',
        render: (value: number) => <>{durationCounter(Number(value))}</>
      }
    ],
    []
  );

  const tooltipContent = (
    <Table
      style={{ width: '100%' }}
      dataSource={problems}
      columns={PROBLEM_COLUMNS}
      pagination={false}
    />
  );

  return count ? (
    <Popover content={tooltipContent}>
      <Tag
        color={severityColor}
        onClick={() =>
          navigate(
            `/monitoring/problems/?groupids=${JSON.stringify([get(item, 'groupid')])}&severities=${JSON.stringify([severity])}`
          )
        }>
        {count}
      </Tag>
    </Popover>
  ) : null;
};

const SeverityCard = ({ severity, data }: { severity: string; data: any }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const count = get(data, 'count', 0);
  const problems = get(data, 'problems', []);

  const { severityName, severityColor } = useSeverityInfo({ severity });

  const PROBLEM_COLUMNS = useMemo(
    () => [
      {
        title: t('Time', { ns: 'monitoring' }),
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        render: (clock: string) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('Host', { ns: 'monitoring' }),
        dataIndex: 'host',
        render: (host: object) => {
          const items: MenuProps['items'] = [
            {
              label: <NavLink to={''}>{t('Inventory', { ns: 'monitoring' })}</NavLink>,
              key: '1-1'
            },
            {
              label: (
                <>
                  <NavLink
                    to={{
                      pathname: '/monitoring/latest-data',
                      search: `?hostids=${JSON.stringify([get(host, 'hostid')])}`
                    }}>
                    {t('Latest data', { ns: 'monitoring' })}
                  </NavLink>
                </>
              ),
              key: '1-2'
            },
            {
              label: (
                <>
                  <NavLink
                    to={{
                      pathname: '/monitoring/problems',
                      search: `?hostids=${JSON.stringify([get(host, 'hostid')])}`
                    }}>
                    {t('Problems', { ns: 'monitoring' })}
                  </NavLink>
                </>
              ),
              key: '1-3'
            },
            {
              label: <NavLink to={''}>{t('Graphs', { ns: 'monitoring' })}</NavLink>,
              key: '1-4'
            },
            {
              label: <NavLink to={''}>{t('Dashboards', { ns: 'monitoring' })}</NavLink>,
              key: '1-5'
            },
            {
              label: <NavLink to={''}>{t('Web', { ns: 'monitoring' })}</NavLink>,
              key: '1-6'
            },
            {
              label: (
                <NavLink to={`/monitoring/hosts/update/${get(host, 'hostid')}`}>
                  {t('Configuration', { ns: 'monitoring' })}
                </NavLink>
              ),
              key: '1-7'
            }
          ];
          return (
            <Dropdown menu={{ items }} trigger={['hover']}>
              <a>{get(host, 'host')}</a>
            </Dropdown>
          );
        }
      },
      {
        title: t('Problem', { ns: 'monitoring' }),
        dataIndex: 'name',
        key: 'name',
        render: (name: string) => <>{name}</>
      },
      {
        title: t('Duration', { ns: 'monitoring' }),
        dataIndex: 'clock',
        render: (value: number) => <>{durationCounter(Number(value))}</>
      }
    ],
    []
  );

  const tooltipContent = (
    <Table
      style={{ width: '100%' }}
      dataSource={problems}
      columns={PROBLEM_COLUMNS}
      pagination={false}
    />
  );

  interface StyledCardProps {
    severityColor: string;
  }

  const StyledCard = styled.div<StyledCardProps>`
    height: 180px;
    padding: 10px;
    cursor: pointer;
    background-color: ${(props) => props.severityColor};
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;

    .title {
      text-align: center;
    }

    .count {
      margin: 0;
    }
  `;

  const styledCardContent = (
    <StyledCard
      severityColor={severityColor}
      onClick={() => navigate(`/monitoring/problems/?severities=${JSON.stringify([severity])}`)}>
      <Typography.Title level={3} className="title">
        {severityName}
      </Typography.Title>
      <Typography.Title level={3} style={{ textAlign: 'center' }}>
        <CountUp start={0} end={count as number} separator=" " className="count" />
      </Typography.Title>
    </StyledCard>
  );

  return problems.length ? (
    <Popover content={tooltipContent}>{styledCardContent}</Popover>
  ) : (
    styledCardContent
  );
};
