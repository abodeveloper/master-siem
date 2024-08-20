import { Tag, type TableProps } from 'antd';
import { UserMethods } from 'api/Methods';
import useOptions from 'hooks/api/useOptions';
import useScheduledReportOptions from 'hooks/options/useScheduledReportOptions';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useScheduledReportsColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  const { CYCLE_OPTIONS, PERIOD_OPTONS } = useScheduledReportOptions();

  const { data: userData } = useOptions({
    method: UserMethods.userGet,
    params: {},
    options: { label: 'username', value: 'userid' }
  });

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'reports' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '15%',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/reports/scheduled-reports/update/${get(item, 'reportid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Owner', { ns: 'reports' }),
        dataIndex: 'userid',
        render: (userid) => {
          console.log(userid);
          console.log(userData);
          const user = userData.find((user) => user.userid === userid);
          console.log(user);
          return (
            <>
              {`${get(user, 'username', '')} ${get(user, 'name', '') || get(user, 'surname', '') ? `(${get(user, 'name', '')} ${get(user, 'surname', '')})` : ''}`}
            </>
          );
        }
      },
      {
        title: t('Repeats', { ns: 'reports' }),
        dataIndex: 'cycle',
        render: (value) => {
          const item = CYCLE_OPTIONS.find((option) => option.value === value);
          return <>{get(item, 'label', '')}</>;
        }
      },
      {
        title: t('Period', { ns: 'reports' }),
        dataIndex: 'period',
        render: (value) => {
          const item = PERIOD_OPTONS.find((option) => option.value === value);
          return <>{get(item, 'label', '')}</>;
        }
      },
      {
        title: t('Last sent', { ns: 'reports' }),
        dataIndex: 'lastsent',
        render: (value) => <>{formatDateTime(value)}</>
      },
      {
        title: t('Status', { ns: 'reports' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '1':
              return <Tag color={'green'}>{t('Enabled', { ns: 'reports' })}</Tag>;
            case '0':
              return <Tag color={'red'}>{t('Disabled', { ns: 'reports' })}</Tag>;
          }
        }
      },
      {
        title: t('Info', { ns: 'reports' }),
        dataIndex: 'info'
      }
    ],
    [filters, search, userData]
  );
};
