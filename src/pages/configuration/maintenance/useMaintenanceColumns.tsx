import { Tag, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useMaintenanceColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Name'),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/maintenance/update/${get(item, 'maintenanceid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Type'),
        dataIndex: 'maintenance_type',
        render: (maintenance_type) => {
          switch (maintenance_type) {
            case '0':
              return <>{t('With data collection')}</>;
            case '1':
              return <>{t('Without data collection')}</>;
          }
        }
      },
      {
        title: t('Active since'),
        dataIndex: 'active_since',
        key: 'active_since',
        sorter: {
          multiple: 2
        },
        defaultSortOrder: `${findSortOrderIndex('active_since', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (clock) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('Active till'),
        dataIndex: 'active_till',
        key: 'active_till',
        sorter: {
          multiple: 3
        },
        defaultSortOrder: `${findSortOrderIndex('active_till', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (clock) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('State'),
        key: 'status',
        render: (_, item) => {
          const startDate = new Date(item.active_since * 1000);
          const endDate = new Date(item.active_till * 1000);
          const currentDate = new Date();

          if (startDate < currentDate && currentDate < endDate) {
            return <Tag color="success">{t('Active')}</Tag>;
          } else if (endDate < currentDate) {
            return <Tag color="error">{t('Expired')}</Tag>;
          } else if (startDate > currentDate) {
            return <Tag>{t('Approaching')}</Tag>;
          }
        }
      },
      {
        title: t('Description'),
        dataIndex: 'description',
        render: (value) => <>{value}</>
      }
    ],
    [defaultFilters]
  );
};
