import { Tag, Typography, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useUserGroupsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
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
        title: t('#'),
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
                  {t('Users')} {items?.length}
                </Link>
              ) : (
                <span>{t('Users')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Members'),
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
        title: t('Frontend access'),
        dataIndex: 'gui_access',
        render: (value, item) => {
          switch (value) {
            case '0':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('System default')}
                </Typography.Text>
              );
            case '1':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('Internal')}
                </Typography.Text>
              );
            case '2':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('LDAP')}
                </Typography.Text>
              );
            case '3':
              return (
                <Typography.Text type={item.users_status === '1' ? 'danger' : 'success'}>
                  {t('Disabled')}
                </Typography.Text>
              );
          }
        }
      },
      {
        title: t('Debug mode'),
        dataIndex: 'debug_mode',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text type={'success'}>{t('Disabled')}</Typography.Text>;
            case '1':
              return <Typography.Text type={'danger'}>{t('Enabled')}</Typography.Text>;
          }
        }
      },
      {
        title: t('Status'),
        dataIndex: 'users_status',
        render: (status) => {
          switch (status) {
            case '0':
              return <Tag color={'green'}>{t('Enabled')}</Tag>;
            case '1':
              return <Tag color={'red'}>{t('Disabled')}</Tag>;
          }
        }
      }
    ],
    [defaultFilters]
  );
};
