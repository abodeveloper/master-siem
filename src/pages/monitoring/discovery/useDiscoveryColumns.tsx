import { Tag, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useDiscoveoryColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Discovery rule', { ns: 'monitoring' }),
        dataIndex: 'drules',
        render: (value) => <>{get(value[0], 'name')}</>
      },
      {
        title: t('Monitored host', { ns: 'monitoring' }),
        dataIndex: 'hosts',
        render: (value) => <>{get(value[0], 'host')}</>
      },
      {
        title: t('IP', { ns: 'monitoring' }),
        dataIndex: 'ip',
        key: 'ip',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('ip', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (value) => <>{value}</>
      },
      {
        title: t('ICMP ping', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status, item) => (
          <>
            {status === '1' ? (
              <Tag color="error">{durationCounter(get(item, 'lastdown'))}</Tag>
            ) : (
              <Tag color="success">{durationCounter(get(item, 'lastup'))}</Tag>
            )}
          </>
        )
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return <Tag color="success">{t('Service up', { ns: 'monitoring' })}</Tag>;
            case '1':
              return <Tag color="error">{t('Service down', { ns: 'monitoring' })}</Tag>;
            case 'unknown':
              return <Tag>{t('Unknown', { ns: 'monitoring' })}</Tag>;
          }
        }
      }
    ],
    [defaultFilters]
  );
};
