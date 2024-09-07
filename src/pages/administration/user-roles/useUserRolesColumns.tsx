import { Tag, Typography, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useUserRolesColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'administration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '10%',
        render: (name, item, index) => {
          return (
            <Link
              to={{
                pathname: `/administration/user-groups/update/${get(item, 'usrgrpid', '')}`
              }}>
              {name}
            </Link>
          );
        }
      },
      {
        title: t('#', { ns: 'monitoring' }),
        dataIndex: 'users',
        width: 100,
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/administration/users',
                    search: `?roleids=${JSON.stringify([item.roleid])}`
                  }}>
                  {t('Users', { ns: 'administration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Users', { ns: 'administration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Users', { ns: 'administration' }),
        dataIndex: 'users',
        width: 250,
        render: (items, item) => {
          return (
            <>
              {items?.map((user: any, index: number) => (
                <>
                  <Link to={`/administration/users/update/${user.userid}`}>
                    {user.username}
                    {(user?.name || user?.surname) && (
                      <>
                        ({user.name} {user.surname})
                      </>
                    )}
                  </Link>
                  {index < items.length - 1 && ', '}
                </>
              ))}
            </>
          );
        }
      }
    ],
    [filters, search]
  );
};
