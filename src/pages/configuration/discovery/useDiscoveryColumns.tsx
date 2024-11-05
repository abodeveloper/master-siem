import { type TableProps } from 'antd';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useDiscoveryColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'configuration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/discovery/update/${get(item, 'druleid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('IP range', { ns: 'configuration' }),
        dataIndex: 'iprange',
        render: (value) => <>{value}</>
      },
      {
        title: t('Interval', { ns: 'configuration' }),
        dataIndex: 'delay',
        render: (value) => <>{value}</>
      },
      {
        title: t('Checks', { ns: 'configuration' }),
        dataIndex: 'dchecks',
        render: (dchecks) => {
          const checks = dchecks.map((item: any) => {
            switch (item.type) {
              case '0':
                return 'SSH';
              case '1':
                return 'LDAP';
              case '2':
                return 'SMTP';
              case '3':
                return 'FTP';
              case '4':
                return 'HTTP';
              case '5':
                return 'POP';
              case '6':
                return 'NNTP';
              case '7':
                return 'IMAP';
              case '8':
                return 'TCP';
              case '9':
                return 'SIEM agent';
              case '10':
                return 'SNMPv1 agent';
              case '11':
                return 'SNMPv2 agent';
              case '12':
                return 'ICMP ping';
              case '13':
                return 'SNMPv3 agent';
              case '14':
                return 'HTTPS';
              case '15':
                return 'Telnet';
            }
          });

          return <>{checks.join(', ')}</>;
        }
      },
      {
        title: t('Status', { ns: 'configuration' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return (
                <span style={{ color: 'green' }}>{t('Enabled', { ns: 'configuration' })}</span>
              );
            case '1':
              return <span style={{ color: 'red' }}>{t('Disabled', { ns: 'configuration' })}</span>;
          }
        }
      }
    ],
    [filters, search]
  );
};
