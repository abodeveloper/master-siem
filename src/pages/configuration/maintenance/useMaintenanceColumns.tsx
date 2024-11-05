import { Tag, type TableProps } from 'antd';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useMaintenanceColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'configuration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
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
        title: t('Type', { ns: 'configuration' }),
        dataIndex: 'maintenance_type',
        render: (maintenance_type) => {
          switch (maintenance_type) {
            case '0':
              return <>{t('With data collection', { ns: 'configuration' })}</>;
            case '1':
              return <>{t('Without data collection', { ns: 'configuration' })}</>;
          }
        }
      },
      {
        title: t('Active since', { ns: 'configuration' }),
        dataIndex: 'active_since',
        key: 'active_since',
        sorter: {
          multiple: 2
        },
        defaultSortOrder: `${findSortOrderIndex('active_since', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (clock) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('Active till', { ns: 'configuration' }),
        dataIndex: 'active_till',
        key: 'active_till',
        sorter: {
          multiple: 3
        },
        defaultSortOrder: `${findSortOrderIndex('active_till', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (clock) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('State', { ns: 'configuration' }),
        key: 'status',
        render: (_, item) => {
          const startDate = new Date(item.active_since * 1000);
          const endDate = new Date(item.active_till * 1000);
          const currentDate = new Date();

          if (startDate < currentDate && currentDate < endDate) {
            return <Tag color="success">{t('Active', { ns: 'configuration' })}</Tag>;
          } else if (endDate < currentDate) {
            return <Tag color="error">{t('Expired', { ns: 'configuration' })}</Tag>;
          } else if (startDate > currentDate) {
            return <Tag>{t('Approaching', { ns: 'configuration' })}</Tag>;
          }
        }
      },
      {
        title: t('Description', { ns: 'configuration' }),
        dataIndex: 'description',
        render: (value) => <>{value}</>
      }
    ],
    [filters, search]
  );
};
