import { Typography, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
type ColumnsType = TableProps['columns'];

export const useTemplateDiscoveryRulesColumns = ({
  defaultFilters
}: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Host', { ns: 'configuration' }),
        dataIndex: 'hosts',
        render: (items, item) => {
          return <>{!isEmpty(items) && <>{get(items[0], 'name')}</>}</>;
        }
      },
      {
        title: t('Name', { ns: 'configuration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        //width: '10%',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/hosts/update/${get(item, 'hostid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Items', { ns: 'configuration' }),
        dataIndex: 'items',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/hosts/items',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Item prototypes ', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Item prototypes ', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Triggers', { ns: 'configuration' }),
        dataIndex: 'triggers',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/hosts/triggers',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Trigger prototypes ', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Trigger prototypes ', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Graphs', { ns: 'configuration' }),
        dataIndex: 'graphs',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/hosts/graphs',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Graph prototypes ', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Graph prototypes ', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Key', { ns: 'configuration' }),
        dataIndex: 'key_',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Interval', { ns: 'configuration' }),
        dataIndex: 'delay',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Type', { ns: 'configuration' }),
        dataIndex: 'type',
        render: (value) => {
          const typeMap: Record<string, any> = {
            '0': t('SIEM agent', { ns: 'configuration' }),
            '2': t('SIEM trapper', { ns: 'configuration' }),
            '3': t('Simple check', { ns: 'configuration' }),
            '5': t('SIEM internal', { ns: 'configuration' }),
            '7': t('SIEM agent (active)', { ns: 'configuration' }),
            '9': t('Web item', { ns: 'configuration' }),
            '10': t('External check', { ns: 'configuration' }),
            '11': t('Database monitor', { ns: 'configuration' }),
            '12': t('IPMI agent', { ns: 'configuration' }),
            '13': t('SSH agent', { ns: 'configuration' }),
            '14': t('Telnet agent', { ns: 'configuration' }),
            '15': t('Calculated', { ns: 'configuration' }),
            '16': t('JMX agent', { ns: 'configuration' }),
            '17': t('SNMP trap', { ns: 'configuration' }),
            '18': t('Dependent item', { ns: 'configuration' }),
            '19': t('HTTP agent', { ns: 'configuration' }),
            '20': t('SNMP agent', { ns: 'configuration' }),
            '21': t('Script', { ns: 'configuration' })
          };
          return (
            <Typography.Text>
              {typeMap[value] || t('Unknown', { ns: 'configuration' })}
            </Typography.Text>
          );
        }
      },
      {
        title: t('Status', { ns: 'configuration' }),
        dataIndex: 'status',
        render: (value) => {
          switch (value) {
            case '0':
              return (
                <Typography.Text type="success">
                  {t('Enabled', { ns: 'configuration' })}
                </Typography.Text>
              );
            case '1':
              return (
                <Typography.Text type="danger">
                  {t('Disabled', { ns: 'configuration' })}
                </Typography.Text>
              );
          }
        }
      }
    ],
    [defaultFilters]
  );
};
