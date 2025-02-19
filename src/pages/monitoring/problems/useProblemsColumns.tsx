import { Tag, type TableProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter, formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useProblemsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Time', { ns: 'monitoring' }),
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        sorter: true,
        defaultSortOrder: `${findSortOrderIndex('clock', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        // sortOrder: `${findSortOrderIndex('clock', filters)}` as 'ascend' | 'descend' | undefined,
        render: (clock, row) => (
          <NavLink to={`/monitoring/problems/${get(row, 'eventid')}`}>
            {formatDateTime(clock)}
          </NavLink>
        )
      },
      {
        title: t('Severity', { ns: 'monitoring' }),
        dataIndex: 'severity',
        render: (severity) => <SeverityTag severity={severity} />
      },
      {
        title: t('Host', { ns: 'monitoring' }),
        dataIndex: 'hosts',
        render: (hosts) => <>{get(hosts[0], 'name', '')}</>
      },
      {
        title: t('Problem', { ns: 'monitoring' }),
        dataIndex: 'name',
        key: 'name',
        // sorter: true,
        // defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
        //   | 'ascend'
        //   | 'descend'
        //   | undefined,
        render: (name, item) => (
          <>
            {name}
            {/* <NavLink to={`/monitoring/latest-data/${get(item, 'items[0].itemid')}?activeTab=1`}>
              {t('Graph', { ns: 'monitoring' })}
            </NavLink>{' '}
            {JSON.stringify(item.items)} */}
          </>
        )
      },
      {
        title: t('Duration', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (value, row) => <>{durationCounter(row.clock)}</>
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
      }
    ],
    [defaultFilters]
  );
};

export const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};
