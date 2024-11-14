import { Tag, type TableProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { Trans } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter, formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useProblemsColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: <Trans ns="monitoring">Time</Trans>,
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        sorter: true,
        defaultSortOrder: `${findSortOrderIndex('clock', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        // sortOrder: `${findSortOrderIndex('clock', filters)}` as 'ascend' | 'descend' | undefined,
        render: (clock, row) => (
          <NavLink to={`/monitoring/problems/${get(row, 'eventid')}/${get(row, 'objectid')}`}>
            {formatDateTime(clock)}
          </NavLink>
        )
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
        sorter: true,
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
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
    [filters, search]
  );
};

const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};
