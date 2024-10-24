import { Table, Tag } from 'antd';
import { get, isEmpty } from 'lodash';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useHostAvailability from '../hooks/useHostAvailability';

interface PropsInterface {
  widgetData: {
    name: string;
    type: string;
    fields: {
      value: string;
      name: string;
      type: string;
    }[];
  };
}

const HostAvailability: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const fields = get(widgetData, 'fields', []);

  const layout = fields.find((item) => item.name === 'layout')?.value || 0;

  const interface_type = fields
    .filter((item) => item.name === 'interface_type')
    .map((item) => item.value);

  const { data, isLoading } = useHostAvailability(widgetData);

  const DATA_COLUMNS_HORIZONTAL = useMemo(
    () => [
      {
        title: t('', { ns: 'monitoring' }),
        dataIndex: 'name',
        width: '10%',
        render: (value: string) => <>{value}</>
      },
      {
        title: t('Available', { ns: 'monitoring' }),
        dataIndex: 'counts',
        render: (value: object) => <Tag color="success">{get(value, 'available.count', 0)}</Tag>
      },
      {
        title: t('Not available', { ns: 'monitoring' }),
        dataIndex: 'counts',
        render: (value: object) => <Tag color="error">{get(value, 'not_available.count', 0)}</Tag>
      },
      {
        title: t('Unknown', { ns: 'monitoring' }),
        dataIndex: 'counts',
        render: (value: object) => <Tag color="processing">{get(value, 'unknown.count', 0)}</Tag>
      },
      {
        title: t('Total', { ns: 'monitoring' }),
        dataIndex: 'total',
        render: (value: string) => <Tag>{value}</Tag>
      }
    ],
    [widgetData, interface_type]
  );

  const DATA_COLUMNS_VERTICAL = useMemo(() => {
    const columns = [
      {
        title: t('', { ns: 'monitoring' }),
        dataIndex: 'name',
        width: '10%',
        render: (value: string) => <>{value}</>
      },
      {
        title: t('SIEM agent', { ns: 'monitoring' }),
        dataIndex: 'counts',
        render: (value: object) => <>{get(value, 'agent.count', 0)}</>,
        key: 'zabbix_agent'
      },
      {
        title: t('SNMP', { ns: 'monitoring' }),
        dataIndex: 'counts',
        render: (value: object) => <>{get(value, 'snmp.count', 0)}</>,
        key: 'snmp'
      },
      {
        title: t('IPMI', { ns: 'monitoring' }),
        dataIndex: 'counts',
        render: (value: object) => <>{get(value, 'ipmi.count', 0)}</>,
        key: 'ipmi'
      },
      {
        title: t('JMX', { ns: 'monitoring' }),
        dataIndex: 'counts',
        render: (value: object) => <>{get(value, 'jmx.count', 0)}</>,
        key: 'jmx'
      }
    ];

    // interface_type asosida ustunlarni filterlash
    return columns.filter((col) => {
      if (col.key === 'zabbix_agent')
        return interface_type.includes('1') || isEmpty(interface_type);
      if (col.key === 'snmp') return interface_type.includes('2') || isEmpty(interface_type);
      if (col.key === 'ipmi') return interface_type.includes('3') || isEmpty(interface_type);
      if (col.key === 'jmx') return interface_type.includes('4') || isEmpty(interface_type);
      return true; // qolgan ustunlarni doimiy qoldirish
    });
  }, [widgetData, interface_type]);

  const DATA_HORIZONTAL = Object.values(get(data, 'hosts_types', []));

  const VALUES = {
    unknown: {
      type: 0,
      name: t('Unknown', { ns: 'monitoring' })
    },
    available: {
      type: 1,
      name: t('Available', { ns: 'monitoring' })
    },
    not_available: {
      type: 2,
      name: t('Not available', { ns: 'monitoring' })
    }
  };

  const DATA_VERTICAL = useMemo(() => {
    return [
      ...['unknown', 'available', 'not_available'].map((status) => {
        return {
          type: get(VALUES, `${status}.type`, 0),
          name: get(VALUES, `${status}.name`, ''),
          counts: {
            agent: {
              count: get(data, `hosts_types.zabbix_agent.counts.${status}.count`, 0),
              type: get(data, 'hosts_types.zabbix_agent.type', 0),
              name: get(data, 'hosts_types.zabbix_agent.name', '')
            },
            snmp: {
              count: get(data, `hosts_types.snmp.counts.${status}.count`, 0),
              type: get(data, 'hosts_types.snmp.type', 0),
              name: get(data, 'hosts_types.snmp.name', '')
            },
            jmx: {
              count: get(data, `hosts_types.jmx.counts.${status}.count`, 0),
              type: get(data, 'hosts_types.jmx.type', 0),
              name: get(data, 'hosts_types.jmx.name', '')
            },
            ipmi: {
              count: get(data, `hosts_types.ipmi.counts.${status}.count`, 0),
              type: get(data, 'hosts_types.ipmi.type', 0),
              name: get(data, 'hosts_types.ipmi.name', '')
            }
          }
        };
      }),
      {
        name: t('Total', { ns: 'monitoring' }),
        counts: {
          agent: {
            count: get(data, `hosts_types.zabbix_agent.total`, 0),
            type: get(data, 'hosts_types.zabbix_agent.type', 0),
            name: get(data, 'hosts_types.zabbix_agent.name', '')
          },
          snmp: {
            count: get(data, `hosts_types.snmp.total`, 0),
            type: get(data, 'hosts_types.snmp.type', 0),
            name: get(data, 'hosts_types.snmp.name', '')
          },
          jmx: {
            count: get(data, `hosts_types.jmx.total`, 0),
            type: get(data, 'hosts_types.jmx.type', 0),
            name: get(data, 'hosts_types.jmx.name', '')
          },
          ipmi: {
            count: get(data, `hosts_types.ipmi.total`, 0),
            type: get(data, 'hosts_types.ipmi.type', 0),
            name: get(data, 'hosts_types.ipmi.name', '')
          }
        }
      }
    ];
  }, [data]);

  const onRow = (record: any, index: number) => {
    return {
      style: {
        backgroundColor:
          record.type == 1
            ? '#F6FFED'
            : record.type == 2
              ? '#FFF2F0'
              : record.type == 0
                ? '#E6F4FF'
                : ''
      }
    };
  };

  return (
    <>
      {layout == 0 ? (
        <Table
          columns={DATA_COLUMNS_HORIZONTAL}
          dataSource={DATA_HORIZONTAL}
          loading={isLoading}
          pagination={false}
        />
      ) : (
        <Table
          columns={DATA_COLUMNS_VERTICAL}
          dataSource={DATA_VERTICAL}
          //@ts-ignore
          onRow={onRow}
          loading={isLoading}
          pagination={false}
        />
      )}
    </>
  );
};

export default HostAvailability;
