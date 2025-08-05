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
        title: t('Host'),
        dataIndex: 'host',
        render: (host) => {
          return <>{get(host, 'host')}</>;
        }
      },
      {
        title: t('IP'),
        dataIndex: 'ip'
      },
      {
        title: t('Status'),
        dataIndex: 'is_online',
        render: (is_online) => {
          switch (is_online) {
            case true:
              return <Tag color="success">{t('Online')}</Tag>;
            case false:
              return <Tag color="error">{t('Offline')}</Tag>;
          }
        }
      },
      {
        title: t('Open ports'),
        dataIndex: 'open_ports'
      },
      {
        title: t('Vulnerabilities'),
        dataIndex: 'vulnerabilities'
      },
      {
        title: t('Last scan'),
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
      title={t('Host monitoring')}
      description={t('Live status of monitored hosts')}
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
