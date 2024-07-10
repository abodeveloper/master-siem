import { Tag, type TableProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { useEffect, useMemo, useState } from 'react';
import { Trans } from 'react-i18next';
import { useLocation } from 'react-router-dom';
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
        title: 'ID',
        dataIndex: 'eventid',
        sorter: {
          multiple: 2
        },
        defaultSortOrder: `${findSortOrderIndex('eventid', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined
      },
      {
        title: <Trans ns="problems">Time</Trans>,
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('clock', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        // sortOrder: `${findSortOrderIndex('clock', filters)}` as 'ascend' | 'descend' | undefined,
        render: (clock) => <>{formatDateTime(clock)}</>
      },
      {
        title: <Trans ns="problems">Severity</Trans>,
        dataIndex: 'severity',
        render: (severity) => <SeverityTag severity={severity} />
      },
      {
        title: <Trans ns="problems">Host</Trans>,
        dataIndex: 'status',
        render: (value) => <>Host name</>
      },
      {
        title: <Trans ns="problems">Problem</Trans>,
        dataIndex: 'name'
      },
      {
        title: <Trans ns="problems">Duration</Trans>,
        dataIndex: 'status',
        render: (value, row) => <>{durationCounter(row.clock)}</>
      },
      {
        title: <Trans ns="problems">Tags</Trans>,
        dataIndex: 'tags',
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
