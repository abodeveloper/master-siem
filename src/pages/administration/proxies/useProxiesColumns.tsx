import { Tag, Typography, type TableProps } from 'antd';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useProxiesColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const [filters, setFilters] = useState(defaultFilters);

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search, defaultFilters]);

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'administration' }),
        dataIndex: 'host',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('host', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '10%',
        render: (name, item, index) => {
          return (
            <Link
              to={{
                pathname: `/administration/proxies/update/${get(item, 'proxyid', '')}`
              }}>
              {name}
            </Link>
          );
        }
      },
      {
        title: t('Mode', { ns: 'administration' }),
        dataIndex: 'status',
        render: (value) => {
          switch (value) {
            case '5':
              return (
                <Typography.Text type={'success'}>
                  {t('Active', { ns: 'administration' })}
                </Typography.Text>
              );
            case '6':
              return (
                <Typography.Text type={'danger'}>
                  {t('Passive', { ns: 'administration' })}
                </Typography.Text>
              );
          }
        }
      },
      {
        title: t('Encryption', { ns: 'administration' }),
        dataIndex: 'encryption',
        render: (_, record) => {
          if (record.status === '5') {
            switch (record.tls_accept) {
              case '7':
                return (
                  <>
                    <Tag color="success">{t('None', { ns: 'administration' })}</Tag>
                    <Tag color="success">{t('PSK', { ns: 'administration' })}</Tag>
                    <Tag color="success">{t('CEFR', { ns: 'administration' })}</Tag>
                  </>
                );
              case '6':
                return (
                  <>
                    <Tag color="success">{t('PSK', { ns: 'administration' })}</Tag>
                    <Tag color="success">{t('CEFR', { ns: 'administration' })}</Tag>
                  </>
                );
              case '5':
                return (
                  <>
                    <Tag color="success">{t('None', { ns: 'administration' })}</Tag>
                    <Tag color="success">{t('CEFR', { ns: 'administration' })}</Tag>
                  </>
                );
              case '4':
                return <Tag color="success">{t('CEFR', { ns: 'administration' })}</Tag>;
              case '3':
                return (
                  <>
                    <Tag color="success">{t('None', { ns: 'administration' })}</Tag>
                    <Tag color="success">{t('PSK', { ns: 'administration' })}</Tag>
                  </>
                );
              case '2':
                return <Tag color="success">{t('PSK', { ns: 'administration' })}</Tag>;
              case '1':
                return <Tag color="success">{t('None', { ns: 'administration' })}</Tag>;
              default:
                return null;
            }
          } else if (record.status === '6') {
            switch (record.tls_connect) {
              case '1':
                return <Tag color="success">{t('None', { ns: 'administration' })}</Tag>;
              case '2':
                return <Tag color="success">{t('PSK', { ns: 'administration' })}</Tag>;
              case '4':
                return <Tag color="success">{t('CEFR', { ns: 'administration' })}</Tag>;
              default:
                return null;
            }
          }
          return null;
        }
      },
      {
        title: t('Compression', { ns: 'administration' }),
        dataIndex: 'auto_compress',
        render: (status) => {
          switch (status) {
            case '1':
              return <Tag color={'green'}>{t('ON', { ns: 'administration' })}</Tag>;
            case '0':
              return <Tag color={'red'}>{t('OFF', { ns: 'administration' })}</Tag>;
          }
        }
      },
      {
        title: t('Last seen', { ns: 'administration' }),
        dataIndex: 'lastaccess',
        render: (value, row) => <>{durationCounter(value)}</>
      },
      {
        title: t('Host count', { ns: 'administration' }),
        dataIndex: 'hosts',
        render: (value) => <>{value?.length}</>
      },
      {
        title: t('Hosts', { ns: 'administration' }),
        dataIndex: 'hosts',
        render: (items, item) => {
          return (
            <>
              {items?.map((host: any, index: number) => (
                <>
                  <Link to={`/configuration/hosts/update/${host.hostid}`}>{get(host, 'name')}</Link>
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
