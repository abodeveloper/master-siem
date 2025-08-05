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
        title: t('IP'),
        dataIndex: 'ip',
        width: '10%',
        render: (ip, item, index) => {
          return (
            <Link
              to={{
                pathname: `/reports/topology/update/${get(item, 'id', '')}`
              }}>
              {ip}
            </Link>
          );
        }
      },
      {
        title: t('Host IP'),
        dataIndex: 'host_ip',
        render: (host_ip) => {
          return <Typography.Text>{host_ip}</Typography.Text>;
        }
      },
      {
        title: t('IP range'),
        dataIndex: 'ip_range',
        render: (ip_range) => {
          return <Typography.Text>{ip_range}</Typography.Text>;
        }
      },
      {
        title: t('Completed'),
        dataIndex: 'completed',
        render: (completed) => {
          return <Typography.Text>{JSON.stringify(completed)}</Typography.Text>;
        }
      },
      {
        title: t('View'),
        dataIndex: 'id',
        render: (id) => {
          return (
            <Link
              to={{
                pathname: `/reports/topology/detail/${id}`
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
