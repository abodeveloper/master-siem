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
        title: t('Username'),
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
        title: t('Name'),
        dataIndex: 'name'
      },
      {
        title: t('Last name'),
        dataIndex: 'surname'
      },

      {
        title: t('User role'),
        dataIndex: 'role',
        render: (value) => {
          return <>{get(value, 'name')}</>;
        }
      },
      {
        title: t('Groups'),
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
        title: t('Login'),
        dataIndex: 'can_login',
        render: (value) => {
          switch (value) {
            case true:
              return <Typography.Text type="success">{t('Ok')}</Typography.Text>;
            case false:
              return <Typography.Text type="danger">{t('Blocked')}</Typography.Text>;
          }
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
        title: t('API access'),
        dataIndex: 'role',
        render: (value) => {
          switch (get(value, 'readonly')) {
            case '1':
              return <Typography.Text type="success">{t('Enabled')}</Typography.Text>;
            case '0':
              return <Typography.Text type="danger">{t('Disabled')}</Typography.Text>;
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
    [filters, search]
  );
};
