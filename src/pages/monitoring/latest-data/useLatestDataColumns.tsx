import { RiErrorWarningFill } from '@remixicon/react';
import { Popover, Tag, Tooltip, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { formatString } from 'utils/helper-return-tsx';
import { durationCounter } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useLatestDataColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Host', { ns: 'monitoring' }),
        dataIndex: 'hosts',
        render: (hosts) => <>{get(hosts[0], 'name', '')}</>
      },
      {
        title: t('Name', { ns: 'monitoring' }),
        dataIndex: 'name',
        key: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (name, row) => (
          <>
            {get(row, 'value_type') === '2' || get(row, 'value_type') === '4' ? (
              <Link to={`/monitoring/latest-data/history/${get(row, 'itemid')}`}>{name} </Link>
            ) : (
              <Link to={`/monitoring/latest-data/${get(row, 'itemid')}?activeTab=2`}>{name} </Link>
            )}
          </>
        )
      },
      {
        title: t('Last check', { ns: 'monitoring' }),
        dataIndex: 'lastclock',
        render: (value, row) => <>{durationCounter(value)}</>
      },
      {
        title: t('Last value', { ns: 'monitoring' }),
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
                    {formatString(value)}
                  </div>
                }>
                {formatString(displayText)}...
              </Popover>
            ) : (
              <>{formatString(value)}</>
            );
          }
        }
      },
      {
        title: t('Change', { ns: 'monitoring' }),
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
        title: t('Tags', { ns: 'monitoring' }),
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
        title: '',
        dataIndex: 'name',
        render: (name, row) => {
          const value_type = get(row, 'value_type');

          if (value_type == '0' || value_type == '3') {
            return (
              <Link to={`/monitoring/latest-data/${get(row, 'itemid')}?activeTab=1`}>
                {t('Graph', { ns: 'monitoring' })}
              </Link>
            );
          } else {
            return (
              <Link to={`/monitoring/latest-data/history/${get(row, 'itemid')}`}>
                {t('History', { ns: 'monitoring' })}
              </Link>
            );
          }
        }
      },
      {
        title: t('Info', { ns: 'monitoring' }),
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
    [defaultFilters]
  );
};
