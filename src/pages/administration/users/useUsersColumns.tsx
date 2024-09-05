import { Tag, Typography, type TableProps } from 'antd';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useUsersColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Username', { ns: 'administration' }),
        dataIndex: 'username',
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
                pathname: `/administration/users/update/${get(item, 'userid', '')}`
              }}>
              {name}
            </Link>
          );
        }
      },
      {
        title: t('Name', { ns: 'administration' }),
        dataIndex: 'name'
      },
      {
        title: t('Last name', { ns: 'administration' }),
        dataIndex: 'surname'
      },

      {
        title: t('User role', { ns: 'administration' }),
        dataIndex: 'role',
        render: (value) => {
          return <>{get(value, 'name')}</>;
        }
      },
      {
        title: t('Groups', { ns: 'configuration' }),
        dataIndex: 'usrgrps',
        width: 250,
        render: (items, item) => {
          return (
            <>
              {items?.map((group: any, index: number) => (
                <>
                  <Link to={`/administration/user-groups/update/${group.usrgrpid}`}>
                    {group.name}
                  </Link>
                  {index < items.length - 1 && ', '}
                </>
              ))}
            </>
          );
        }
      },
      {
        title: t('Login', { ns: 'administration' }),
        dataIndex: 'can_login',
        render: (value) => {
          switch (value) {
            case true:
              return (
                <Typography.Text type="success">
                  {t('Ok', { ns: 'administration' })}
                </Typography.Text>
              );
            case false:
              return (
                <Typography.Text type="danger">
                  {t('Blocked', { ns: 'administration' })}
                </Typography.Text>
              );
          }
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
        title: t('API access', { ns: 'administration' }),
        dataIndex: 'role',
        render: (value) => {
          switch (get(value, 'readonly')) {
            case '1':
              return (
                <Typography.Text type="success">
                  {t('Enabled', { ns: 'administration' })}
                </Typography.Text>
              );
            case '0':
              return (
                <Typography.Text type="danger">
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
