import { Popover, Table, Tag, Typography, type TableProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
type ColumnsType = TableProps['columns'];

export const useHostItemsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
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
        //width: '10%',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/hosts/items/${get(item, 'hosts[0].hostid', '')}/update/${get(item, 'itemid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Host'),
        dataIndex: 'hosts',
        render: (items, item) => {
          return <>{!isEmpty(items) && <>{get(items[0], 'name')}</>}</>;
        }
      },
      {
        title: t('Triggers'),
        dataIndex: 'triggers',
        render: (items, item) => {
          const SeverityTag = ({ severity }: { severity: string }) => {
            const { severityName, severityColor } = useSeverityInfo({ severity });
            return <Tag color={severityColor}>{severityName}</Tag>;
          };

          const DATA_COLUMNS = [
            {
              title: t('Severity'),
              dataIndex: 'priority',
              render: (severity: string) => <SeverityTag severity={severity} />
            },
            {
              title: t('Value'),
              dataIndex: 'value',
              render: (value: string) => {
                switch (value) {
                  case '0':
                    return <Typography.Text type="success">{t('OK')}</Typography.Text>;
                  case '1':
                    return <Typography.Text type="danger">{t('PROBLEM')}</Typography.Text>;
                }
              }
            },
            {
              title: t('Name'),
              dataIndex: 'description',
              render: (name: string, item: Record<string, any>) => {
                return <>{`${name}`}</>;
              }
            },
            {
              title: t('Expression'),
              dataIndex: 'expression',
              render: (value: string) => {
                return <Typography.Text>{value}</Typography.Text>;
              }
            },
            {
              title: t('Status'),
              dataIndex: 'status',
              render: (value: string) => {
                switch (value) {
                  case '0':
                    return <Typography.Text type="success">{t('Enabled')}</Typography.Text>;
                  case '1':
                    return <Typography.Text type="danger">{t('Disabled')}</Typography.Text>;
                }
              }
            }
          ];

          const tooltipContent = (
            <Table
              style={{ width: '100%' }}
              dataSource={items}
              columns={DATA_COLUMNS}
              pagination={false}
            />
          );

          return (
            <>
              {!isEmpty(items) && (
                <>
                  <Popover content={tooltipContent}>
                    <Link
                      to={{
                        pathname: '/configuration/triggers',
                        search: `?hostids=${JSON.stringify([item.hostid])}`
                      }}>
                      {t('Triggers')} {items?.length}
                    </Link>
                  </Popover>
                </>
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
        title: t('History'),
        dataIndex: 'history',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Trends'),
        dataIndex: 'trends',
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
      },
      {
        title: t('Tags'),
        dataIndex: 'tags',
        width: 200,
        render: (tags) => (
          <>
            {tags.map((item: any, index: number) => (
              <Tag key={index} style={{ marginBottom: '5px' }}>
                {item.tag}: {item.value}
              </Tag>
            ))}
          </>
        )
      }
    ],
    [defaultFilters]
  );
};
