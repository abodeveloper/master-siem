import { Tag, type TableProps, Dropdown, Button, Tooltip, Flex, Table, Popover } from 'antd';
import { HostInterfaceAvailableEnum } from 'enums/host-interface-available.enum';
import { HostInterfaceTypeEnum } from 'enums/host-interface-type.enum';
import { get, isEmpty } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import type { MenuProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';

type ColumnsType = TableProps['columns'];

export const useHostsColumns = ({ defaultFilters }: any): ColumnsType => {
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
        dataIndex: 'host',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '10%',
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
                    pathname: '/configuration/items',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Items', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Items', { ns: 'configuration' })}</span>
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
                    pathname: '/configuration/triggers',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Triggers', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Triggers', { ns: 'configuration' })}</span>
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
                    pathname: '/configuration/graphs',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Graphs', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Graphs', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Discovery', { ns: 'configuration' }),
        dataIndex: 'discoveries',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/discoveries',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Discovery', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Discovery', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Web', { ns: 'configuration' }),
        dataIndex: 'httpTests',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/web',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Web', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Web', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Interfaces', { ns: 'configuration' }),
        dataIndex: 'interfaces',
        render: (interfaces) => `${get(interfaces[0], 'ip', '')}: ${get(interfaces[0], 'port', '')}`
      },
      {
        title: t('Templates', { ns: 'configuration' }),
        dataIndex: 'parentTemplates',
        width: 350,
        render: (items, item) => {
          return (
            <>
              {items?.map((template: any, index: number) => (
                <React.Fragment key={template.templateid}>
                  <Link to={`/configuration/templates/update/${template.templateid}`}>
                    {template.name}
                  </Link>
                  {index < items.length - 1 && ', '}
                </React.Fragment>
              ))}
            </>
          );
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
      },
      {
        title: t('Availability', { ns: 'configuration' }),
        dataIndex: 'interfaces',
        render: (interfaces) => {
          // Group interfaces by type
          const groupedInterfaces = interfaces.reduce((acc: any, interfaceItem: any) => {
            const type = get(interfaceItem, 'type', '');
            if (!acc[type]) {
              acc[type] = [];
            }
            acc[type].push(interfaceItem);
            return acc;
          }, {});

          // Map of type enums to text
          const typeMap = {
            [HostInterfaceTypeEnum.Agent]: 'Agent',
            [HostInterfaceTypeEnum.SNMP]: 'SNMP',
            [HostInterfaceTypeEnum.JMX]: 'JMX',
            [HostInterfaceTypeEnum.IPMI]: 'IPMI'
          };

          // Map of availability enums to colors
          const colorMap = {
            [HostInterfaceAvailableEnum.available]: 'green',
            [HostInterfaceAvailableEnum.unavailable]: 'red',
            [HostInterfaceAvailableEnum.unknown]: 'default'
          };

          return (
            <Flex>
              {Object.entries(groupedInterfaces)
                .slice(0, 4)
                .map(([type, interfaceItems], index) => {
                  const typeText = typeMap[type] || 'Unknown';
                  const color = colorMap[interfaceItems[0]?.available] || 'default';

                  const columns = [
                    {
                      title: t('Interface', { ns: 'configuration' }),
                      dataIndex: 'ip',
                      render: (status: any, row: any) => {
                        return (
                          <>
                            {get(row, 'ip', '')}: {get(row, 'port', '')}
                          </>
                        );
                      }
                    },
                    {
                      title: t('Status', { ns: 'configuration' }),
                      dataIndex: 'available',
                      render: (status: any) => {
                        switch (status) {
                          case '0':
                            return <Tag>{t('Unknown', { ns: 'configuration' })}</Tag>;
                          case '1':
                            return <Tag>{t('Available', { ns: 'configuration' })}</Tag>;
                          case '2':
                            return <Tag>{t('Unavailable', { ns: 'configuration' })}</Tag>;
                        }
                      }
                    },
                    {
                      title: t('Error', { ns: 'configuration' }),
                      dataIndex: 'error'
                    }
                  ];

                  // Tooltip content with details of all interfaces of the same type
                  const tooltipContent = (
                    <Table
                      style={{ width: '100%' }}
                      dataSource={interfaceItems}
                      columns={columns}
                      pagination={false}
                    />
                  );

                  return (
                    <Popover key={index} content={tooltipContent}>
                      <Tag color={color}>{typeText}</Tag>
                    </Popover>
                  );
                })}
            </Flex>
          );
        }
      },
      {
        title: t('Agent encryption', { ns: 'configuration' }),
        dataIndex: 'encryption',
        render: (_, row) => {
          const tls_accept = get(row, 'tls_accept');
          const tls_connect = get(row, 'tls_connect');

          let TLS_ACCEPT_OUTPUT;
          let TLS_CONNECT_OUTPUT;

          switch (tls_accept) {
            case '7':
              TLS_ACCEPT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('None', { ns: 'configuration' })}</Tag>
                  <Tag color={'green'}>{t('PSK', { ns: 'configuration' })}</Tag>
                  <Tag color={'green'}>{t('CEFR', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '6':
              TLS_ACCEPT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('PSK', { ns: 'configuration' })}</Tag>
                  <Tag color={'green'}>{t('CEFR', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '5':
              TLS_ACCEPT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('None', { ns: 'configuration' })}</Tag>
                  <Tag color={'green'}>{t('CEFR', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '4':
              TLS_ACCEPT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('CEFR', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '3':
              TLS_ACCEPT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('None', { ns: 'configuration' })}</Tag>
                  <Tag color={'green'}>{t('PSK', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '2':
              TLS_ACCEPT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('PSK', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '1':
              TLS_ACCEPT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('None', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
          }

          switch (tls_connect) {
            case '1':
              TLS_CONNECT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('None', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '2':
              TLS_CONNECT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('PSK', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            case '4':
              TLS_CONNECT_OUTPUT = (
                <Flex>
                  <Tag color={'green'}>{t('CEFR', { ns: 'configuration' })}</Tag>
                </Flex>
              );
              break;
            default:
              return '';
          }

          return (
            <Flex>
              {TLS_ACCEPT_OUTPUT}
              {TLS_CONNECT_OUTPUT}
            </Flex>
          );
        }
      },

      {
        title: t('Tags', { ns: 'configuration' }),
        dataIndex: 'tags',
        width: 200,
        render: (inheritedTags) => (
          <>
            {inheritedTags.map((item: any, index: number) => (
              <Tag key={index} style={{ marginBottom: '5px' }}>
                {item.tag}: {item.value}
              </Tag>
            ))}
          </>
        )
      }
    ],
    [filters, search]
  );
};
