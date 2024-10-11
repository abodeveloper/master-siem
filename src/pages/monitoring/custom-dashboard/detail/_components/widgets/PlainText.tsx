import { Table } from 'antd';
import { useProblemsColumns } from 'pages/monitoring/problems/useProblemsColumns';
import React from 'react';
import useProblems from '../hooks/useProblems';
import usePlainText from '../hooks/usePlainText';
import { useTranslation } from 'react-i18next';
import { get } from 'lodash';
import { formatDateTime } from 'utils/time-formatter';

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

const PlainText: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const { data, isLoading } = usePlainText(widgetData);

  const DATA_COLUMNS = [
    {
      title: t('Timestamp', { ns: 'monitoring' }),
      dataIndex: 'clock',
      render: (value: string) => <>{formatDateTime(value)}</>
    },
    {
      title: t('Host', { ns: 'monitoring' }),
      dataIndex: 'item',
      render: (value: string) => <>{get(value, 'hosts[0].name')}</>
    },
    {
      title: t('Item', { ns: 'monitoring' }),
      dataIndex: 'item',
      render: (value: string) => <>{get(value, 'name')}</>
    },
    {
      title: t('Item', { ns: 'monitoring' }),
      dataIndex: 'item',
      render: (value: string) => <>{get(value, 'description')}</>
    },
    {
      title: t('Value', { ns: 'monitoring' }),
      dataIndex: 'value',
      render: (value: string, row: any) => (
        <>
          {value} {get(row, 'item.units')}
        </>
      )
    }
  ];

  return (
    <Table
      rowKey={'clock'}
      columns={DATA_COLUMNS}
      dataSource={get(data, 'valueData', [])}
      loading={isLoading}
      pagination={false}
    />
  );
};

export default PlainText;
