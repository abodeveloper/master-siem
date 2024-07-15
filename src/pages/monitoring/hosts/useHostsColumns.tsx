import { Tag, type TableProps } from 'antd';
import { HostInterfaceAvailableEnum } from 'enums/host-interface-available.enum';
import { HostInterfaceTypeEnum } from 'enums/host-interface-type.enum';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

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
        width: '10%'
      },
      {
        title: t('Interfaces', { ns: 'monitoring' }),
        dataIndex: 'interfaces',
        render: (interfaces) => `${get(interfaces[0], 'ip', '')}: ${get(interfaces[0], 'port', '')}`
      },
      {
        title: t('Availability', { ns: 'monitoring' }),
        dataIndex: 'interfaces',
        render: (interfaces) => {
          const type = get(interfaces[0], 'type', '');
          const available = get(interfaces[0], 'available', false);
          let color = '';
          let typeText = '';
          switch (type) {
            case HostInterfaceTypeEnum.Agent:
              typeText = 'Agent';
              break;
            case HostInterfaceTypeEnum.SNMP:
              typeText = 'SNMP';
              break;
            case HostInterfaceTypeEnum.JMX:
              typeText = 'JMX';
              break;
            case HostInterfaceTypeEnum.IPMI:
              typeText = 'IPMI';
              break;
          }
          switch (available) {
            case HostInterfaceAvailableEnum.available:
              color = 'green';
              break;
            case HostInterfaceAvailableEnum.unavailable:
              color = 'red';
              break;
            case HostInterfaceAvailableEnum.unknown:
              color = 'black';
              break;
          }
          return <Tag color={color}>{typeText}</Tag>;
        }
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return <span style={{ color: 'green' }}>Enabled</span>;
            case '1':
              return <span style={{ color: 'red' }}>Disabled</span>;
          }
        }
      },
      {
        title: t('Tags', { ns: 'monitoring' }),
        dataIndex: 'inheritedTags',
        width: 500,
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
        render: (items, item) => (
          <Link
            to={{
              pathname: '/monitoring/latest-data',
              search: `?hostids=${item.hostid}`
            }}>
            {t('Latest Data', { ns: 'monitoring' })} {items?.length}
          </Link>
        )
      },
      {
        title: t('Dashboards', { ns: 'monitoring' }),
        dataIndex: 'dashboards',
        render: (dashboards, item) => (
          <Link to={`${item.hostid}/dashboards`}>
            {t('Dashboards', { ns: 'monitoring' })} {dashboards?.length}
          </Link>
        )
      },
      {
        title: t('Graphs', { ns: 'monitoring' }),
        dataIndex: 'graphs',
        render: (graphs, item) => (
          <Link to={`${item.hostid}/graphs`}>
            {t('Graphs', { ns: 'monitoring' })} {graphs?.length}
          </Link>
        )
      }
    ],
    [filters, search]
  );
};
