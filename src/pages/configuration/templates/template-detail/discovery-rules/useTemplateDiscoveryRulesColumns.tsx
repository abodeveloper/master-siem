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
        title: t('Host'),
        dataIndex: 'hosts',
        render: (items, item) => {
          return <>{!isEmpty(items) && <>{get(items[0], 'name')}</>}</>;
        }
      },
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
        title: t('Items'),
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
                  {t('Item prototypes ')} {items?.length}
                </Link>
              ) : (
                <span>{t('Item prototypes ')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Triggers'),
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
                  {t('Trigger prototypes ')} {items?.length}
                </Link>
              ) : (
                <span>{t('Trigger prototypes ')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Graphs'),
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
                  {t('Graph prototypes ')} {items?.length}
                </Link>
              ) : (
                <span>{t('Graph prototypes ')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Key'),
        dataIndex: 'key_',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Interval'),
        dataIndex: 'delay',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Type'),
        dataIndex: 'type',
        render: (value) => {
          const typeMap: Record<string, any> = {
            '0': t('SIEM agent'),
            '2': t('SIEM trapper'),
            '3': t('Simple check'),
            '5': t('SIEM internal'),
            '7': t('SIEM agent (active)'),
            '9': t('Web item'),
            '10': t('External check'),
            '11': t('Database monitor'),
            '12': t('IPMI agent'),
            '13': t('SSH agent'),
            '14': t('Telnet agent'),
            '15': t('Calculated'),
            '16': t('JMX agent'),
            '17': t('SNMP trap'),
            '18': t('Dependent item'),
            '19': t('HTTP agent'),
            '20': t('SNMP agent'),
            '21': t('Script')
          };
          return <Typography.Text>{typeMap[value] || t('Unknown')}</Typography.Text>;
        }
      },
      {
        title: t('Status'),
        dataIndex: 'status',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text type="success">{t('Enabled')}</Typography.Text>;
            case '1':
              return <Typography.Text type="danger">{t('Disabled')}</Typography.Text>;
          }
        }
      }
    ],
    [defaultFilters]
  );
};
