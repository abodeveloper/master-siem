import { type TableProps } from 'antd';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useDashboardColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'monitoring' }),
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
                  pathname: `/monitoring/custom-dashboard/update/${dashboardid}`
                }}>
                {t('View dashboard', { ns: 'monitoring' })}
              </Link>
            </>
          );
        }
      }
    ],
    [filters, search]
  );
};
