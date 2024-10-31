import { Table, Tag } from 'antd';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useHostAvailability from '../hooks/useHostAvailability';
import { NavLink } from 'react-router-dom';
import { get } from 'lodash';
import useWebMonitoring from '../hooks/useWebMonitoring';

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

const WebMonitoring: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useWebMonitoring(widgetData);

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Host group', { ns: 'monitoring' }),
        dataIndex: 'name',
        render: (value: string, row: object) => (
          <NavLink
            to={{
              pathname: '/monitoring/problems',
              search: `?groupids=${JSON.stringify([get(row, 'groupid')])}`
            }}>
            {value}
          </NavLink>
        )
      },
      {
        title: t('Ok', { ns: 'monitoring' }),
        dataIndex: 'ok',
        render: (value: number) => <Tag color="success">{value}</Tag>
      },
      {
        title: t('Failed', { ns: 'monitoring' }),
        dataIndex: 'failed',
        render: (value: number) => <Tag color="error">{value}</Tag>
      },
      {
        title: t('Unknown', { ns: 'monitoring' }),
        dataIndex: 'unknown',
        render: (value: number) => <Tag>{value}</Tag>
      }
    ],
    [widgetData]
  );

  return (
    <>
      <Table
        columns={DATA_COLUMNS}
        dataSource={Object.values(data)}
        loading={isLoading}
        pagination={false}
      />
    </>
  );
};

export default WebMonitoring;
