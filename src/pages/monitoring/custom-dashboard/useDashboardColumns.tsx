import { type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useDashboardColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'monitoring' }),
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
                  pathname: `/monitoring/custom-dashboard/update/${get(item, 'dashboardid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('View', { ns: 'monitoring' }),
        dataIndex: 'dashboardid',
        render: (dashboardid) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/monitoring/custom-dashboard/view/${dashboardid}`
                }}>
                {t('View dashboard', { ns: 'monitoring' })}
              </Link>
            </>
          );
        }
      }
    ],
    [defaultFilters]
  );
};
