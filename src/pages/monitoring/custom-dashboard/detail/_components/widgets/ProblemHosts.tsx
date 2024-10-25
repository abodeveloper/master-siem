import { Popover, Table, Tag } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get, isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useNavigate } from 'react-router-dom';
import useProblemHosts from '../hooks/useProblemHosts';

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

const ProblemHosts: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useProblemHosts(widgetData);

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Host group', { ns: 'monitoring' }),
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
        title: t('Without problems', { ns: 'monitoring' }),
        dataIndex: ['without_problems', 'count'],
        render: (value: number) => <>{value !== 0 && value}</>
      },
      {
        title: t('With problems', { ns: 'monitoring' }),
        dataIndex: 'with_problems',
        render: (value: object) => <CountTag data={value} widgetData={widgetData} />
      },
      {
        title: t('Total', { ns: 'monitoring' }),
        dataIndex: 'groupid',
        render: (value: string, row: object) => (
          <>{get(row, 'without_problems.count', 0) + get(row, 'with_problems.count', 0)}</>
        )
      }
    ],
    [widgetData, data]
  );

  return (
    <>
      <Table columns={DATA_COLUMNS} dataSource={data} loading={isLoading} pagination={false} />
    </>
  );
};

export default ProblemHosts;

const CountTag = ({
  data,
  widgetData
}: {
  data: object;
  widgetData: {
    name: string;
    type: string;
    fields: {
      value: string;
      name: string;
      type: string;
    }[];
  };
}) => {
  const { t } = useTranslation();

  const fields = get(widgetData, 'fields', []);

  const severities = fields.filter((item) => item.name === 'severities').map((item) => item.value);

  const count = get(data, 'count', 'A');
  const hosts = get(data, 'hosts', []);

  const HOST_COLUMNS = useMemo(
    () => [
      {
        title: t('Host', { ns: 'monitoring' }),
        dataIndex: 'name',
        width: '10%',
        render: (value: string, row: object) => (
          <NavLink
            to={{
              pathname: '/monitoring/problems',
              search: `?hostids=${JSON.stringify([get(row, 'hostid')])}`
            }}>
            {value}
          </NavLink>
        )
      },
      {
        title: t('Disaster', { ns: 'monitoring' }),
        dataIndex: ['severity', 'disaster'],
        render: (value: number) => <SeverityTag severity={'5'} count={value} />,
        hidden: !severities.includes('5') && !isEmpty(severities)
      },
      {
        title: t('High', { ns: 'monitoring' }),
        dataIndex: ['severity', 'high'],
        render: (value: number) => <SeverityTag severity={'4'} count={value} />,
        hidden: !severities.includes('4') && !isEmpty(severities)
      },
      {
        title: t('Average', { ns: 'monitoring' }),
        dataIndex: ['severity', 'average'],
        render: (value: number) => <SeverityTag severity={'3'} count={value} />,
        hidden: !severities.includes('3') && !isEmpty(severities)
      },
      {
        title: t('Warning', { ns: 'monitoring' }),
        dataIndex: ['severity', 'warning'],
        render: (value: number) => <SeverityTag severity={'2'} count={value} />,
        hidden: !severities.includes('2') && !isEmpty(severities)
      },
      {
        title: t('Information', { ns: 'monitoring' }),
        dataIndex: ['severity', 'information'],
        render: (value: number) => <SeverityTag severity={'1'} count={value} />,
        hidden: !severities.includes('1') && !isEmpty(severities)
      },
      {
        title: t('Average', { ns: 'monitoring' }),
        dataIndex: ['severity', 'not_classified'],
        render: (value: number) => <SeverityTag severity={'0'} count={value} />,
        hidden: !severities.includes('0') && !isEmpty(severities)
      },
      {
        title: t('Total', { ns: 'monitoring' }),
        dataIndex: ['total'],
        render: (value: number) => <>{value}</>
      }
    ],
    [data]
  );

  const tooltipContent = (
    <Table style={{ width: '100%' }} dataSource={hosts} columns={HOST_COLUMNS} pagination={false} />
  );

  return count ? (
    <Popover content={tooltipContent}>
      <div>{count}</div>
    </Popover>
  ) : null;
};

const SeverityTag = ({ severity, count }: { severity: string; count: number }) => {
  const { severityColor } = useSeverityInfo({ severity });
  return count ? <Tag color={severityColor}>{count}</Tag> : null;
};
