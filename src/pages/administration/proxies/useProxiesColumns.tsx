import { Tag, Typography, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useProxiesColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Name'),
        dataIndex: 'host',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('host', defaultFilters)}` as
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
        title: t('Mode'),
        dataIndex: 'status',
        render: (value) => {
          switch (value) {
            case '5':
              return <Typography.Text type={'success'}>{t('Active')}</Typography.Text>;
            case '6':
              return <Typography.Text type={'danger'}>{t('Passive')}</Typography.Text>;
          }
        }
      },
      {
        title: t('Encryption'),
        dataIndex: 'encryption',
        render: (_, record) => {
          if (record.status === '5') {
            switch (record.tls_accept) {
              case '7':
                return (
                  <>
                    <Tag color="success">{t('None')}</Tag>
                    <Tag color="success">{t('PSK')}</Tag>
                    <Tag color="success">{t('CEFR')}</Tag>
                  </>
                );
              case '6':
                return (
                  <>
                    <Tag color="success">{t('PSK')}</Tag>
                    <Tag color="success">{t('CEFR')}</Tag>
                  </>
                );
              case '5':
                return (
                  <>
                    <Tag color="success">{t('None')}</Tag>
                    <Tag color="success">{t('CEFR')}</Tag>
                  </>
                );
              case '4':
                return <Tag color="success">{t('CEFR')}</Tag>;
              case '3':
                return (
                  <>
                    <Tag color="success">{t('None')}</Tag>
                    <Tag color="success">{t('PSK')}</Tag>
                  </>
                );
              case '2':
                return <Tag color="success">{t('PSK')}</Tag>;
              case '1':
                return <Tag color="success">{t('None')}</Tag>;
              default:
                return null;
            }
          } else if (record.status === '6') {
            switch (record.tls_connect) {
              case '1':
                return <Tag color="success">{t('None')}</Tag>;
              case '2':
                return <Tag color="success">{t('PSK')}</Tag>;
              case '4':
                return <Tag color="success">{t('CEFR')}</Tag>;
              default:
                return null;
            }
          }
          return null;
        }
      },
      {
        title: t('Compression'),
        dataIndex: 'auto_compress',
        render: (status) => {
          switch (status) {
            case '1':
              return <Tag color={'green'}>{t('ON')}</Tag>;
            case '0':
              return <Tag color={'red'}>{t('OFF')}</Tag>;
          }
        }
      },
      {
        title: t('Last seen'),
        dataIndex: 'lastaccess',
        render: (value, row) => <>{durationCounter(value)}</>
      },
      {
        title: t('Host count'),
        dataIndex: 'hosts',
        render: (value) => <>{value?.length}</>
      },
      {
        title: t('Hosts'),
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
    [defaultFilters]
  );
};
