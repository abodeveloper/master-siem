import { RiErrorWarningFill } from '@remixicon/react';
import { Popover, Tag, Tooltip, type TableProps } from 'antd';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { Trans } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useLatestDataColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: <Trans ns="monitoring">Host</Trans>,
        dataIndex: 'hosts',
        render: (hosts) => <>{get(hosts[0], 'name', '')}</>
      },
      {
        title: <Trans ns="monitoring">Name</Trans>,
        dataIndex: 'name',
        key: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (name, row) => (
          <Link to={`/monitoring/latest-data/${get(row, 'itemid')}?activeTab=2`}>{name} </Link>
        )
      },
      {
        title: <Trans ns="monitoring">Last check</Trans>,
        dataIndex: 'lastclock',
        render: (value, row) => <>{durationCounter(value)}</>
      },
      {
        title: <Trans ns="monitoring">Last value</Trans>,
        dataIndex: 'lastvalue',
        render: (value, row) => {
          const value_type = get(row, 'value_type');
          if (value_type === '0' || value_type === '3') {
            return (
              <>
                {value} {row.units}
              </>
            );
          } else {
            const displayText = String(value).slice(0, 30);
            const isTruncated = String(value).length > 30;

            return isTruncated ? (
              <Popover
                key={value}
                content={
                  <div style={{ width: '400px', maxHeight: '400px', overflow: 'auto' }}>
                    {value}
                  </div>
                }>
                {displayText}...
              </Popover>
            ) : (
              <>{value}</>
            );
          }
        }
      },
      {
        title: <Trans ns="monitoring">Change</Trans>,
        dataIndex: 'prevvalue',
        render: (value, row) => {
          const value_type = get(row, 'value_type');

          if (value_type === '0' || value_type === '3') {
            return (
              <>
                {get(row, 'lastvalue') - value} {row.units}
              </>
            );
          } else {
            return null;
          }
        }
      },
      {
        title: <Trans ns="problems">Tags</Trans>,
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
      },
      {
        title: <Trans ns="monitoring"></Trans>,
        dataIndex: 'name',
        render: (name, row) => {
          const value_type = get(row, 'value_type');

          if (value_type == '0' || value_type == '3') {
            return (
              <Link to={`/monitoring/latest-data/${get(row, 'itemid')}?activeTab=1`}>
                <Trans ns="monitoring">Graph</Trans>
              </Link>
            );
          } else {
            return null;
          }
        }
      },
      {
        title: <Trans ns="monitoring">Info</Trans>,
        dataIndex: 'error',
        render: (error) => (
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
    [filters, search]
  );
};
