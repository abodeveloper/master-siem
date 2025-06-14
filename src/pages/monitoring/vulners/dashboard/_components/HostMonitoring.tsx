import { RiPieChartLine } from '@remixicon/react';
import { Tag } from 'antd';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { durationCounter } from 'utils/time-formatter';
import useHostMonitoring from '../hooks/useHostMonitoring';
import CardWrapper from './CardWrapper';

interface PropsInterface {
  rangeFields: {
    time_from: string | number;
    time_till: string | number;
  };
}

const HostMonitoring: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useHostMonitoring(rangeFields);

  const columns = useMemo(
    () => [
      {
        title: t('Host', { ns: 'monitoring' }),
        dataIndex: 'host',
        render: (host) => {
          return <>{get(host, 'host')}</>;
        }
      },
      {
        title: t('IP', { ns: 'monitoring' }),
        dataIndex: 'ip'
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'is_online',
        render: (is_online) => {
          switch (is_online) {
            case true:
              return <Tag color="success">{t('Online', { ns: 'monitoring' })}</Tag>;
            case false:
              return <Tag color="error">{t('Offline', { ns: 'monitoring' })}</Tag>;
          }
        }
      },
      {
        title: t('Open ports', { ns: 'monitoring' }),
        dataIndex: 'open_ports'
      },
      {
        title: t('Vulnerabilities', { ns: 'monitoring' }),
        dataIndex: 'vulnerabilities'
      },
      {
        title: t('Last scan', { ns: 'monitoring' }),
        dataIndex: 'last_scan',
        render: (last_scan) => {
          return <>{durationCounter(last_scan)}</>;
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
        rowKey={'host_id'}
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
