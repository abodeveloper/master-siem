import { type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useUserRolesColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'administration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (name, item, index) => {
          return (
            <Link
              to={{
                pathname: `/administration/user-roles/update/${get(item, 'roleid', '')}`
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
    [defaultFilters]
  );
};
