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
        title: t('Discovery rule'),
        dataIndex: 'drules',
        render: (value) => <>{get(value[0], 'name')}</>
      },
      {
        title: t('Monitored host'),
        dataIndex: 'hosts',
        render: (value) => <>{get(value[0], 'host')}</>
      },
      {
        title: t('IP'),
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
        title: t('ICMP ping'),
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
        title: t('Status'),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return <Tag color="success">{t('Service up')}</Tag>;
            case '1':
              return <Tag color="error">{t('Service down')}</Tag>;
            case 'unknown':
              return <Tag>{t('Unknown')}</Tag>;
          }
        }
      }
    ],
    [defaultFilters]
  );
};
