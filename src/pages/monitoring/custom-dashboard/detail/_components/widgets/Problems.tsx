import { Table, Tag } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get } from 'lodash';
import React, { useMemo } from 'react';
import { Trans } from 'react-i18next';
import { durationCounter, formatDateTime } from 'utils/time-formatter';
import useProblems from '../hooks/useProblems';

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

const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};

const Problems: React.FC<PropsInterface> = ({ widgetData }) => {
  const { data, isLoading } = useProblems(widgetData);

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: <Trans ns="monitoring">Time</Trans>,
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        render: (clock) => <>{formatDateTime(clock)}</>
      },
      {
        title: <Trans ns="monitoring">Severity</Trans>,
        dataIndex: 'severity',
        render: (severity) => <SeverityTag severity={severity} />
      },
      {
        title: <Trans ns="monitoring">Host</Trans>,
        dataIndex: 'hosts',
        render: (hosts) => <>{get(hosts[0], 'name', '')}</>
      },
      {
        title: <Trans ns="monitoring">Problem</Trans>,
        dataIndex: 'name',
        key: 'name',
        render: (name) => <>{name}</>
      },
      {
        title: <Trans ns="monitoring">Duration</Trans>,
        dataIndex: 'status',
        render: (value, row) => <>{durationCounter(row.clock)}</>
      },
      {
        title: <Trans ns="monitoring">Tags</Trans>,
        dataIndex: 'tags',
        width: 400,
        render: (tags) => (
          <>
            {tags.map((item: any, index: number) => (
              <Tag key={index} style={{ marginBottom: '5px' }}>
                {item.tag}: {item.value}
              </Tag>
            ))}
          </>
        )
      }
    ],
    []
  );

  return (
    <Table
      rowKey={'eventid'}
      columns={DATA_COLUMNS}
      dataSource={data}
      loading={isLoading}
      pagination={false}
    />
  );
};

export default Problems;
