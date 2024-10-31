import { Table, Typography } from 'antd';
import { get } from 'lodash';
import React from 'react';
import { useTranslation } from 'react-i18next';
import useProblemHosts from '../hooks/useProblemHosts';
import useUrl from '../hooks/useUrl';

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

const URL: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useUrl(widgetData);

  const url = get(data, 'url');
  const is_available = get(data, 'is_available', false);

  const DATA = [
    {
      parameter: t('URL', { ns: 'monitoring' }),
      value: (
        <Typography.Text strong>
          <a href={url} target="_blank">
            {url}
          </a>
        </Typography.Text>
      )
    },
    {
      parameter: t('Is available', { ns: 'monitoring' }),
      value: (
        <Typography.Text>
          {is_available ? (
            <Typography.Text type="success" strong>
              {t('True', { ns: 'monitoring' })}
            </Typography.Text>
          ) : (
            <Typography.Text type="danger"> {t('False', { ns: 'monitoring' })}</Typography.Text>
          )}
        </Typography.Text>
      )
    }
  ];

  const DATA_COLUMNS = [
    {
      title: t('Parameter', { ns: 'monitoring' }),
      dataIndex: 'parameter'
    },
    {
      title: t('Value', { ns: 'monitoring' }),
      dataIndex: 'value'
    }
  ];

  return (
    <>
      <Table
        rowKey={'parameter'}
        columns={DATA_COLUMNS}
        dataSource={DATA}
        loading={isLoading}
        pagination={false}
      />
    </>
  );
};

export default URL;
