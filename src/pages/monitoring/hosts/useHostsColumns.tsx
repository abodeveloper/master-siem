import { Tag, type TableProps, Dropdown, Button, Tooltip, Flex, Popover, Table } from 'antd';
import { HostInterfaceAvailableEnum } from 'enums/host-interface-available.enum';
import { HostInterfaceTypeEnum } from 'enums/host-interface-type.enum';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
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
        title: t('Name', { ns: 'monitoring' }),
        dataIndex: 'host',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '10%',
        render: (name, item, index) => {
          const items: MenuProps['items'] = [
            {
              key: '1',
              // type: 'group',
              label: 'HOST',
              children: [
                {
                  label: <NavLink to={''}>{t('Inventory', { ns: 'monitoring' })}</NavLink>,
                  key: '1-1'
                },
                {
                  label: <NavLink to={''}>{t('Latest data', { ns: 'monitoring' })}</NavLink>,
                  key: '1-2'
                },
                {
                  label: <NavLink to={''}>{t('Problems', { ns: 'monitoring' })}</NavLink>,
                  key: '1-3'
                },
                {
                  label: <NavLink to={''}>{t('Graphs', { ns: 'monitoring' })}</NavLink>,
                  key: '1-4'
                },
                {
                  label: <NavLink to={''}>{t('Dashboards', { ns: 'monitoring' })}</NavLink>,
                  key: '1-5'
                },
                {
                  label: <NavLink to={''}>{t('Web', { ns: 'monitoring' })}</NavLink>,
                  key: '1-6'
                },
                {
                  label: (
                    <NavLink to={`update/${item.hostid}`}>
                      {t('Configuration', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  key: '1-7'
                }
              ]
            },
            {
              type: 'divider'
            },
            {
              key: '2',
              type: 'group',
              label: 'SCRIPTS',
              children: [
                {
                  label: (
                    <NavLink to={''}>{t('Detect operating system', { ns: 'monitoring' })}</NavLink>
                  ),
                  key: '2-1'
                },
                {
                  label: <NavLink to={''}>{t('Ping', { ns: 'monitoring' })}</NavLink>,
                  key: '2-2'
                },
                {
                  label: <NavLink to={''}>{t('Traceroute', { ns: 'monitoring' })}</NavLink>,
                  key: '2-3'
                }
              ]
            }
          ];
          return (
            <Dropdown menu={{ items }} trigger={['click']}>
              <a>{name}</a>
            </Dropdown>
          );
        }
      },
      {
        title: t('Interfaces', { ns: 'monitoring' }),
        dataIndex: 'interfaces',
        render: (interfaces) => `${get(interfaces[0], 'ip', '')}: ${get(interfaces[0], 'port', '')}`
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
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return <span style={{ color: 'green' }}>{t('Enabled', { ns: 'monitoring' })}</span>;
            case '1':
              return <span style={{ color: 'red' }}>{t('Disabled', { ns: 'monitoring' })}</span>;
          }
        }
      },
      {
        title: t('Tags', { ns: 'monitoring' }),
        dataIndex: 'inheritedTags',
        width: 400,
        render: (inheritedTags) => (
          <>
            {inheritedTags.map((item: any, index: number) => (
              <Tag key={index} style={{ marginBottom: '5px' }}>
                {item.tag}: {item.value}
              </Tag>
            ))}
          </>
        )
      },
      {
        title: t('Latest Data', { ns: 'monitoring' }),
        dataIndex: 'items',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/monitoring/latest-data',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Latest Data', { ns: 'monitoring' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Latest Data', { ns: 'monitoring' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Problems', { ns: 'monitoring' }),
        dataIndex: 'triggers',
        render: (triggers, item) => {
          let Not_classfield = 0;
          let Information = 0;
          let Warning = 0;
          let Average = 0;
          let High = 0;
          let Disaster = 0;

          const problems = triggers.filter(({ value }: any) => value === '1');

          problems.forEach((element: any) => {
            switch (get(element, 'priority', '')) {
              case '0':
                Not_classfield += 1;
                break;
              case '1':
                Information += 1;
                break;
              case '2':
                Warning += 1;
                break;
              case '3':
                Average += 1;
                break;
              case '4':
                High += 1;
                break;
              case '5':
                Disaster += 1;
                break;
            }
          });

          return (
            <>
              <Flex vertical gap={'middle'}>
                {!isEmpty(problems) && (
                  <Link
                    to={{
                      pathname: '/monitoring/problems',
                      search: `?hostids=${JSON.stringify([item.hostid])}`
                    }}>
                    {t('Problems', { ns: 'monitoring' })} {problems?.length}
                  </Link>
                )}
                <Button.Group>
                  {Disaster > 0 && (
                    <SeverityButton
                      hostid={get(item, 'hostid', '')}
                      severity={'5'}
                      count={Disaster}
                    />
                  )}
                  {High > 0 && (
                    <SeverityButton hostid={get(item, 'hostid', '')} severity={'4'} count={High} />
                  )}
                  {Average > 0 && (
                    <SeverityButton
                      hostid={get(item, 'hostid', '')}
                      severity={'3'}
                      count={Average}
                    />
                  )}
                  {Warning > 0 && (
                    <SeverityButton
                      hostid={get(item, 'hostid', '')}
                      severity={'2'}
                      count={Warning}
                    />
                  )}
                  {Information > 0 && (
                    <SeverityButton
                      hostid={get(item, 'hostid', '')}
                      severity={'1'}
                      count={Information}
                    />
                  )}
                  {Not_classfield > 0 && (
                    <SeverityButton
                      hostid={get(item, 'hostid', '')}
                      severity={'0'}
                      count={Not_classfield}
                    />
                  )}
                </Button.Group>
              </Flex>
            </>
          );
        }
      },
      {
        title: t('Dashboards', { ns: 'monitoring' }),
        dataIndex: 'dashboards',
        render: (dashboards, item) => {
          return (
            <>
              {!isEmpty(dashboards) ? (
                <Link
                  to={{
                    pathname: '/monitoring/dashboards',
                    search: `?hostids=${item.hostid}`
                  }}>
                  {t('Dashboards', { ns: 'monitoring' })} {dashboards?.length}
                </Link>
              ) : (
                <span>{t('Dashboards', { ns: 'monitoring' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Graphs', { ns: 'monitoring' }),
        dataIndex: 'graphs',
        render: (graphs, item) => {
          return (
            <>
              {!isEmpty(graphs) ? (
                <Link
                  to={{
                    pathname: '/monitoring/graphs',
                    search: `?hostids=${item.hostid}`
                  }}>
                  {t('Graphs', { ns: 'monitoring' })} {graphs?.length}
                </Link>
              ) : (
                <span>{t('Graphs', { ns: 'monitoring' })}</span>
              )}
            </>
          );
        }
      }
    ],
    [filters, search]
  );
};

const SeverityButton = ({
  hostid,
  count,
  severity
}: {
  hostid: string;
  count: number;
  severity: string;
}) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });

  const navigate = useNavigate();

  return (
    <Tooltip title={severityName}>
      <Button
        style={{ backgroundColor: severityColor }}
        onClick={() =>
          navigate(
            `/monitoring/problems?hostids=${JSON.stringify([hostid])}&severities=${JSON.stringify([severity])}`
          )
        }>
        {count}
      </Button>
    </Tooltip>
  );
};
