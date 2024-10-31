import { Table, Tag } from 'antd';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useHostAvailability from '../hooks/useHostAvailability';
import useDiscoveryStatus from '../hooks/useDiscoveryStatus';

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

const DiscoveryStatus: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useDiscoveryStatus(widgetData);

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Discovery rule', { ns: 'monitoring' }),
        dataIndex: 'name',
        render: (value: string) => <>{value}</>
      },
      {
        title: t('Up', { ns: 'monitoring' }),
        dataIndex: 'up',
        render: (value: number) => <Tag color="success">{value}</Tag>
      },
      {
        title: t('Down', { ns: 'monitoring' }),
        dataIndex: 'down',
        render: (value: number) => <Tag color="error">{value}</Tag>
      }
    ],
    [widgetData]
  );

  return (
    <>
      <Table columns={DATA_COLUMNS} dataSource={data} loading={isLoading} pagination={false} />
    </>
  );
};

export default DiscoveryStatus;
