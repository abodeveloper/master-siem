import type { MenuProps } from 'antd';
import {
  Button,
  Dropdown,
  Flex,
  Popover,
  Spin,
  Table,
  Tag,
  Tooltip,
  Typography,
  type TableProps
} from 'antd';
import ApiService from 'api/ApiService';
import { ScriptMethods } from 'api/Methods';
import { HostInterfaceAvailableEnum } from 'enums/host-interface-available.enum';
import { HostInterfaceTypeEnum } from 'enums/host-interface-type.enum';
import useOptions from 'hooks/api/useOptions';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get, isEmpty } from 'lodash';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useHostsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  const { data: auditLogData } = useOptions({
    method: 'auditlog.get',
    params: {
      output: ['action', 'resourceid', 'username', 'clock'],
      filter: { resourcetype: '4', action: [0, 1] }
    }
  });

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'monitoring' }),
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
          const items: MenuProps['items'] = [
            {
              key: '1',
              label: t('HOST'),
              children: [
                {
                  label: (
                    <NavLink to={`/inventory/hosts/${get(item, 'hostid')}`}>
                      {t('Inventory', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  key: '1-1'
                },
                {
                  label: (
                    <NavLink
                      to={{
                        pathname: '/monitoring/latest-data',
                        search: `?hostids=${JSON.stringify([item.hostid])}`
                      }}>
                      {t('Latest Data', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  disabled: item?.items == 0,
                  key: '1-2'
                },
                {
                  label: (
                    <NavLink
                      to={{
                        pathname: '/monitoring/problems',
                        search: `?hostids=${JSON.stringify([item.hostid])}`
                      }}>
                      {t('Problems', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  key: '1-3'
                },
                {
                  label: (
                    <NavLink
                      to={{
                        pathname: `/monitoring/hosts/graphs/${item.hostid}`
                      }}>
                      {t('Graphs', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  disabled: item?.graphs == 0,
                  key: '1-4'
                },
                {
                  label: (
                    <NavLink
                      to={{
                        pathname: `/monitoring/hosts/dashboards/${item.hostid}`
                      }}>
                      {t('Dashboards', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  disabled: item?.dashboards == 0,
                  key: '1-5'
                },
                {
                  label: (
                    <NavLink
                      to={{
                        pathname: `/monitoring/hosts/web-scenarios`,
                        search: `?hostids=${JSON.stringify([item.hostid])}`
                      }}>
                      {t('Web', { ns: 'monitoring' })}
                    </NavLink>
                  ),
                  disabled: item?.httpTests == 0,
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
              label: t('SCRIPTS'),
              children: [
                {
                  label: (
                    <ScriptComponent
                      hostid={get(item, 'hostid')}
                      name={t('Detect operating system', { ns: 'monitoring' })}
                    />
                  ),
                  key: '2-0'
                },
                {
                  label: (
                    <ScriptComponent
                      hostid={get(item, 'hostid')}
                      name={t('Ping', { ns: 'monitoring' })}
                    />
                  ),
                  key: '2-1'
                },
                {
                  label: (
                    <ScriptComponent
                      hostid={get(item, 'hostid')}
                      name={t('Traceroute', { ns: 'monitoring' })}
                    />
                  ),
                  key: '2-2'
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
        render: (interfaces) => {
          return (
            <>
              {get(interfaces[0], 'ip') &&
                get(interfaces[0], 'port') &&
                `${get(interfaces[0], 'ip', '')}:${get(interfaces[0], 'port', '')}`}
            </>
          );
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
              {items > 0 && (
                <Link
                  to={{
                    pathname: '/monitoring/latest-data',
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Latest Data', { ns: 'monitoring' })} {items}
                </Link>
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
              {dashboards > 0 && (
                <Link
                  to={{
                    pathname: `/monitoring/hosts/dashboards/${item.hostid}`
                  }}>
                  {t('Dashboards', { ns: 'monitoring' })} {dashboards}
                </Link>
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
              {graphs > 0 && (
                <Link
                  to={{
                    pathname: `/monitoring/hosts/graphs/${item.hostid}`
                  }}>
                  {t('Graphs', { ns: 'monitoring' })} {graphs}
                </Link>
              )}
            </>
          );
        }
      },
      {
        title: t('Web', { ns: 'monitoring' }),
        dataIndex: 'httpTests',
        width: 100,
        render: (httpTests, item) => {
          return (
            <>
              {httpTests > 0 && (
                <Link
                  to={{
                    pathname: `/monitoring/hosts/web-scenarios`,
                    search: `?hostids=${JSON.stringify([item.hostid])}`
                  }}>
                  {t('Web', { ns: 'monitoring' })} {httpTests}
                </Link>
              )}
            </>
          );
        }
      },
      {
        title: t('Created', { ns: 'monitoring' }),
        dataIndex: 'hostid',
        render: (hostid) => {
          const log = auditLogData.find((item) => item.resourceid == hostid && item.action == 0);

          const clock = get(log, 'clock', 0);

          if (clock > 0) {
            return (
              <Flex gap={'middle'} vertical>
                <Typography.Text>
                  <Tag bordered={false} color="success">
                    {get(log, 'username')}
                  </Tag>
                </Typography.Text>
                <Typography.Text>{formatDateTime(clock)}</Typography.Text>
              </Flex>
            );
          } else {
            return null;
          }
        }
      },
      {
        title: t('Updated', { ns: 'monitoring' }),
        dataIndex: 'hostid',
        render: (hostid) => {
          const log = auditLogData.find((item) => item.resourceid == hostid && item.action == 1);

          const clock = get(log, 'clock', 0);

          if (clock > 0) {
            return (
              <Flex gap={'middle'} vertical>
                <Typography.Text>
                  <Tag bordered={false} color="processing">
                    {get(log, 'username')}
                  </Tag>
                </Typography.Text>
                <Typography.Text>{formatDateTime(clock)}</Typography.Text>
              </Flex>
            );
          } else {
            return null;
          }
        }
      }
    ],
    [defaultFilters, auditLogData]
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

  const { setPageFilters } = useFilterStore();

  return (
    <Tooltip title={severityName}>
      <Button
        style={{ backgroundColor: severityColor }}
        onClick={() => {
          navigate(
            `/monitoring/problems?hostids=${JSON.stringify([hostid])}&severities=${JSON.stringify([severity])}`
          );
          setPageFilters('MONITORING_PROBLEMS', { hostids: [hostid], severities: [severity] });
        }}>
        {count}
      </Button>
    </Tooltip>
  );
};

import { Modal } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import useFilterStore from 'store/useFilterStore';
import { formatDateTime } from 'utils/time-formatter';
import { formatString } from 'utils/helper-return-tsx';

export const ScriptComponent = ({ hostid, name }: { hostid: string; name: string }) => {
  const { t } = useTranslation();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [modalContent, setModalContent] = useState('');
  const [modalTitle, setModalTitle] = useState('');

  const handleOk = () => {
    setIsModalVisible(false);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
  };

  const { data } = useOptions({
    method: ScriptMethods.scriptGet,
    params: {}
  });

  const scriptExecuteMutate = useMutation({
    mutationFn: (values: any) => ApiService.AnyRequest(ScriptMethods.scriptExecute, values),
    onSuccess: (res) => {
      setModalContent(get(res, 'value', ''));
    },
    onError: (error: any) => {
      setModalContent(get(error, 'data'));
    }
  });

  const handleExecute = (hostid: string) => {
    const script = data.find((item) => item.name === name);
    scriptExecuteMutate.mutate({ hostid, scriptid: get(script, 'scriptid') });
    setModalTitle(get(script, 'name'));
    setIsModalVisible(true);
  };

  return (
    <>
      <div onClick={() => handleExecute(hostid)}>{name}</div>
      <Modal
        title={modalTitle}
        open={isModalVisible}
        onCancel={handleCancel}
        footer={[
          <CustomButton key="cancel" onClick={handleCancel}>
            {t('Cancel', { ns: 'common' })}
          </CustomButton>,
          <CustomButton
            key="ok"
            type="primary"
            onClick={handleOk}
            disabled={scriptExecuteMutate.isLoading}
            loading={scriptExecuteMutate.isLoading}>
            {t('OK')}
          </CustomButton>
        ]}>
        <div style={{ padding: '20px 0 10px 0' }}>
          {scriptExecuteMutate.isLoading ? (
            <Flex
              align="center"
              justify="center"
              gap="middle"
              style={{ width: '100%', minHeight: '150px' }}>
              <Spin size="large" />
            </Flex>
          ) : (
            <Typography.Text style={{fontSize: '11px'}} type={scriptExecuteMutate.isError ? 'danger' : 'success'}>
              {formatString(modalContent)}
            </Typography.Text>
          )}
        </div>
      </Modal>
    </>
  );
};
