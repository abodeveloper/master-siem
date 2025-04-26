import { RiPieChartLine } from '@remixicon/react';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import useOsFamilies from '../hooks/useOsFamilies';
import CardWrapper from './CardWrapper';

interface PropsInterface {
  rangeFields: {
    time_from: string;
    time_till: string;
  };
}

const HostMonitoring: React.FC<PropsInterface> = () => {
  const { t } = useTranslation();

  const { isLoading } = useOsFamilies();

  const data = [
    {
      id: 38,
      ip: '192.168.101.126',
      names: [
        {
          id: 59,
          host_id: 38,
          name: 'dlp',
          type: null,
          created_at: '2024-10-22T20:00:00.000000Z',
          updated_at: '2024-10-22T20:00:00.000000Z'
        }
      ],
      port: 22,
      cve_count: 46,
      protocol: 'tcp',
      service: 'ssh',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-22T20:31:07.000000Z'
    },
    {
      id: 38,
      ip: '192.168.101.126',
      names: [
        {
          id: 59,
          host_id: 38,
          name: 'dlp',
          type: null,
          created_at: '2024-10-22T20:00:00.000000Z',
          updated_at: '2024-10-22T20:00:00.000000Z'
        }
      ],
      port: 111,
      cve_count: 5,
      protocol: 'tcp',
      service: 'rpcbind',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-22T20:31:08.000000Z'
    },
    {
      id: 42,
      ip: '192.168.101.126',
      names: [
        {
          id: 66,
          host_id: 42,
          name: 'dlp',
          type: null,
          created_at: '2024-10-23T20:00:00.000000Z',
          updated_at: '2024-10-23T20:00:00.000000Z'
        }
      ],
      port: 22,
      cve_count: 46,
      protocol: 'tcp',
      service: 'ssh',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-23T20:31:13.000000Z'
    },
    {
      id: 42,
      ip: '192.168.101.126',
      names: [
        {
          id: 66,
          host_id: 42,
          name: 'dlp',
          type: null,
          created_at: '2024-10-23T20:00:00.000000Z',
          updated_at: '2024-10-23T20:00:00.000000Z'
        }
      ],
      port: 111,
      cve_count: 5,
      protocol: 'tcp',
      service: 'rpcbind',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-23T20:31:13.000000Z'
    },
    {
      id: 46,
      ip: '192.168.101.126',
      names: [
        {
          id: 73,
          host_id: 46,
          name: 'dlp',
          type: null,
          created_at: '2024-10-24T20:00:00.000000Z',
          updated_at: '2024-10-24T20:00:00.000000Z'
        }
      ],
      port: 22,
      cve_count: 46,
      protocol: 'tcp',
      service: 'ssh',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-24T20:34:28.000000Z'
    },
    {
      id: 46,
      ip: '192.168.101.126',
      names: [
        {
          id: 73,
          host_id: 46,
          name: 'dlp',
          type: null,
          created_at: '2024-10-24T20:00:00.000000Z',
          updated_at: '2024-10-24T20:00:00.000000Z'
        }
      ],
      port: 111,
      cve_count: 5,
      protocol: 'tcp',
      service: 'rpcbind',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-24T20:34:29.000000Z'
    },
    {
      id: 50,
      ip: '192.168.101.126',
      names: [
        {
          id: 80,
          host_id: 50,
          name: 'dlp',
          type: null,
          created_at: '2024-10-25T20:00:00.000000Z',
          updated_at: '2024-10-25T20:00:00.000000Z'
        }
      ],
      port: 111,
      cve_count: 5,
      protocol: 'tcp',
      service: 'rpcbind',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-25T20:34:28.000000Z'
    },
    {
      id: 54,
      ip: '192.168.101.126',
      names: [
        {
          id: 87,
          host_id: 54,
          name: 'dlp',
          type: null,
          created_at: '2024-10-26T20:00:00.000000Z',
          updated_at: '2024-10-26T20:00:00.000000Z'
        }
      ],
      port: 22,
      cve_count: 46,
      protocol: 'tcp',
      service: 'ssh',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-26T20:45:12.000000Z'
    },
    {
      id: 54,
      ip: '192.168.101.126',
      names: [
        {
          id: 87,
          host_id: 54,
          name: 'dlp',
          type: null,
          created_at: '2024-10-26T20:00:00.000000Z',
          updated_at: '2024-10-26T20:00:00.000000Z'
        }
      ],
      port: 111,
      cve_count: 5,
      protocol: 'tcp',
      service: 'rpcbind',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-26T20:45:13.000000Z'
    },
    {
      id: 58,
      ip: '192.168.101.126',
      names: [
        {
          id: 94,
          host_id: 58,
          name: 'dlp',
          type: null,
          created_at: '2024-10-27T20:00:00.000000Z',
          updated_at: '2024-10-27T20:00:00.000000Z'
        }
      ],
      port: 22,
      cve_count: 46,
      protocol: 'tcp',
      service: 'ssh',
      state: 'open',
      reason: 'syn-ack',
      scan_date: '2024-10-27T20:45:20.000000Z'
    }
  ];

  const columns =  useMemo(
      () => [
        {
          title: t('IP', { ns: 'monitoring' }),
          dataIndex: 'ip',
          width: '10%',
          render: (ip, item) => {
            return (
              <>
                <Link
                  to={{
                    pathname: `/monitoring/vulners/vulner-hosts/${get(item, 'id')}/${get(item, 'port')}`
                  }}>
                  {ip}
                </Link>
              </>
            );
          }
        },
        {
          title: t('Host name', { ns: 'monitoring' }),
          dataIndex: 'names',
          width: '10%',
          render: (names, item) => {
            return <>{get(names[0], 'name')}</>;
          }
        },
        {
          title: t('Port', { ns: 'monitoring' }),
          dataIndex: 'port'
        },
        {
          title: t('Protocol', { ns: 'monitoring' }),
          dataIndex: 'protocol'
        },
        {
          title: t('Service', { ns: 'monitoring' }),
          dataIndex: 'service'
        },
        {
          title: t('Port state', { ns: 'monitoring' }),
          dataIndex: 'state'
        },
        // {
        //   title: t('CVE count', { ns: 'monitoring' }),
        //   dataIndex: 'cve_count',
        //   render: (value) => {
        //     const has_cve = get(defaultFilters, 'has_cve', '-1');
  
        //     return (
        //       <>
        //         {has_cve == '-1' && value > 0 ? (
        //           <Tag color={'error'}>{value}</Tag>
        //         ) : (
        //           <div>{value}</div>
        //         )}
        //       </>
        //     );
        //   }
        // },
        {
          title: t('Scan date', { ns: 'monitoring' }),
          dataIndex: 'scan_date',
          render: (value) => {
            return (
              <>
                {value.slice(0, 10)} {value.slice(11, 16)}
              </>
            );
          }
        }
      ],
      []
    );

  return (
    <CardWrapper
      title={t('Host monitoring', { ns: 'monitoring' })}
      description={t('Live status of monitored hosts', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <CustomDataTable
        rowKey={'hostid'}
        columns={columns}
        dataSource={data}
        loading={isLoading}
        pagination={false}
        bordered={false}
      />
    </CardWrapper>
  );
};

export default HostMonitoring;
