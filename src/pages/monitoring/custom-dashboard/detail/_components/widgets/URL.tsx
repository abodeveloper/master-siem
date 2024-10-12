import { Table, Typography } from 'antd';
import { get } from 'lodash';
import React from 'react';
import { useTranslation } from 'react-i18next';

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

  const fields = get(widgetData, 'fields', []);

  const url = fields.find((item: any) => item.name === 'url')?.value;
  const is_available = fields.find((item: any) => item.name === 'url')?.is_available;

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
      {/* <iframe
        src={url}
        width="100%"
        height="415px"
        title={get(widgetData, 'name')}
        style={{ border: 'none' }}
      /> */}

      <Table
        rowKey={'parameter'}
        columns={DATA_COLUMNS}
        dataSource={DATA}
        loading={false}
        pagination={false}
      />
    </>
  );
};

export default URL;
