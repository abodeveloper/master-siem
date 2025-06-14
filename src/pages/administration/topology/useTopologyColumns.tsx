import { Typography, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useTopologyColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('IP', { ns: 'administration' }),
        dataIndex: 'ip',
        width: '10%',
        render: (ip, item, index) => {
          return (
            <Link
              to={{
                pathname: `/administration/topology/update/${get(item, 'id', '')}`
              }}>
              {ip}
            </Link>
          );
        }
      },
      {
        title: t('Host IP', { ns: 'administration' }),
        dataIndex: 'host_ip',
        render: (host_ip) => {
          return <Typography.Text>{host_ip}</Typography.Text>;
        }
      },
      {
        title: t('IP range', { ns: 'administration' }),
        dataIndex: 'ip_range',
        render: (ip_range) => {
          return <Typography.Text>{ip_range}</Typography.Text>;
        }
      },
      {
        title: t('Completed', { ns: 'administration' }),
        dataIndex: 'completed',
        render: (completed) => {
          return <Typography.Text>{JSON.stringify(completed)}</Typography.Text>;
        }
      },
      {
        title: t('View', { ns: 'administration' }),
        dataIndex: 'id',
        render: (id) => {
          return (
            <Link
              to={{
                pathname: `/administration/topology/detail/${id}`
              }}>
              {t('View')}
            </Link>
          );
        }
      }
    ],
    [defaultFilters]
  );
};
