import { RiTableAltLine } from '@remixicon/react';
import { Flex, Popover, Table, Tag } from 'antd';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import useTopHostsByProblems from '../hooks/useTopHostsByProblems';
import CardWrapper from './CardWrapper';
import { get } from 'lodash';
import { HostInterfaceTypeEnum } from 'enums/host-interface-type.enum';
import { HostInterfaceAvailableEnum } from 'enums/host-interface-available.enum';

const TopHostsByProblems = () => {
  const { t } = useTranslation();

  const { data, isLoading } = useTopHostsByProblems();

  const columns = [
    {
      title: t('Name'),
      dataIndex: 'name',
      render: (name: string, item: any) => {
        return (
          <>
            <Link
              to={{
                pathname: '/monitoring/problems',
                search: `?hostids=${JSON.stringify([item.hostid])}`
              }}>
              {name}
            </Link>
          </>
        );
      }
    },
    {
      title: t('Count of problems'),
      dataIndex: 'cnt'
    },
    {
      title: t('Availability'),
      dataIndex: 'interfaces',
      render: (interfaces: any[]) => {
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
                    title: t('Interface'),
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
                    title: t('Status'),
                    dataIndex: 'available',
                    render: (status: any) => {
                      switch (status) {
                        case '0':
                          return <Tag>{t('Unknown')}</Tag>;
                        case '1':
                          return <Tag>{t('Available')}</Tag>;
                        case '2':
                          return <Tag>{t('Unavailable')}</Tag>;
                      }
                    }
                  },
                  {
                    title: t('Error'),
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
      title: t('Status'),
      dataIndex: 'status',
      render: (status: string) => {
        switch (status) {
          case '0':
            return <Tag color="green">{t('Enabled')}</Tag>;
          case '1':
            return <Tag color="red">{t('Disabled')}</Tag>;
        }
      }
    }
  ];

  return (
    <CardWrapper
      title={t('Top hosts by count of problems')}
      icon={<RiTableAltLine className="icon" />}
      loading={isLoading}>
      <CustomDataTable
        rowKey={'hostid'}
        columns={columns}
        dataSource={[...data].sort((a, b) => b.cnt - a.cnt)}
        loading={isLoading}
        pagination={false}
        bordered={false}
      />
    </CardWrapper>
  );
};

export default TopHostsByProblems;
