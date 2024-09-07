import { Tag, Typography, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useUserGroupsColumns = ({ defaultFilters }: any): ColumnsType => {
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
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/administration/users',
                    search: `?usrgrpids=${JSON.stringify([item.usrgrpid])}`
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
        title: t('Members', { ns: 'administration' }),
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
      },
      {
        title: t('Frontend access', { ns: 'administration' }),
        dataIndex: 'gui_access',
        render: (value, item) => {
          switch (value) {
            case '0':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('System default', { ns: 'administration' })}
                </Typography.Text>
              );
            case '1':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('Internal', { ns: 'administration' })}
                </Typography.Text>
              );
            case '2':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('LDAP', { ns: 'administration' })}
                </Typography.Text>
              );
            case '3':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('Disabled', { ns: 'administration' })}
                </Typography.Text>
              );
          }
        }
      },
      {
        title: t('Debug mode', { ns: 'administration' }),
        dataIndex: 'debug_mode',
        render: (value) => {
          switch (value) {
            case '0':
              return (
                <Typography.Text type={'success'}>
                  {t('Disabled', { ns: 'administration' })}
                </Typography.Text>
              );
            case '1':
              return (
                <Typography.Text type={'danger'}>
                  {t('Enabled', { ns: 'administration' })}
                </Typography.Text>
              );
          }
        }
      },
      {
        title: t('Status', { ns: 'administration' }),
        dataIndex: 'users_status',
        render: (status) => {
          switch (status) {
            case '0':
              return <Tag color={'green'}>{t('Enabled', { ns: 'administration' })}</Tag>;
            case '1':
              return <Tag color={'red'}>{t('Disabled', { ns: 'administration' })}</Tag>;
          }
        }
      }
    ],
    [filters, search]
  );
};
