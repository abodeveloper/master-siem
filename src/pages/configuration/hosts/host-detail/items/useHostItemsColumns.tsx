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
        title: t('Host', { ns: 'configuration' }),
        dataIndex: 'hosts',
        render: (items, item) => {
          return <>{!isEmpty(items) && <>{get(items[0], 'name')}</>}</>;
        }
      },
      {
        title: t('Triggers', { ns: 'configuration' }),
        dataIndex: 'triggers',
        render: (items, item) => {
          const SeverityTag = ({ severity }: { severity: string }) => {
            const { severityName, severityColor } = useSeverityInfo({ severity });
            return <Tag color={severityColor}>{severityName}</Tag>;
          };

          const DATA_COLUMNS = [
            {
              title: t('Severity', { ns: 'monitoring' }),
              dataIndex: 'priority',
              render: (severity: string) => <SeverityTag severity={severity} />
            },
            {
              title: t('Value', { ns: 'configuration' }),
              dataIndex: 'value',
              render: (value: string) => {
                switch (value) {
                  case '0':
                    return (
                      <Typography.Text type="success">
                        {t('OK', { ns: 'configuration' })}
                      </Typography.Text>
                    );
                  case '1':
                    return (
                      <Typography.Text type="danger">
                        {t('PROBLEM', { ns: 'configuration' })}
                      </Typography.Text>
                    );
                }
              }
            },
            {
              title: t('Name', { ns: 'configuration' }),
              dataIndex: 'description',
              render: (name: string, item: Record<string, any>) => {
                return <>{`${name}`}</>;
              }
            },
            {
              title: t('Expression', { ns: 'configuration' }),
              dataIndex: 'expression',
              render: (value: string) => {
                return <Typography.Text>{value}</Typography.Text>;
              }
            },
            {
              title: t('Status', { ns: 'configuration' }),
              dataIndex: 'status',
              render: (value: string) => {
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
                      {t('Triggers', { ns: 'configuration' })} {items?.length}
                    </Link>
                  </Popover>
                </>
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
        title: t('History', { ns: 'configuration' }),
        dataIndex: 'history',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Trends', { ns: 'configuration' }),
        dataIndex: 'trends',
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
      },
      {
        title: t('Tags', { ns: 'configuration' }),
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
