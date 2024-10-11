import { Table, Typography } from 'antd';
import { get } from 'lodash';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { formatDateTime } from 'utils/time-formatter';
import useItemValue from '../hooks/useItemValue';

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

const Item: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  //const fields = get(widgetData, 'fields', []);

  //const show = fields.filter((item: any) => item.name === 'show').map((item: any) => item.value);

  const {
    data: { itemData, valueData },
    isLoading
  } = useItemValue(widgetData);

  const DATA = [
    {
      parameter: t('Host', { ns: 'monitoring' }),
      value: <Typography.Text strong>{get(itemData, 'hosts[0].host')}</Typography.Text>
    },
    {
      parameter: t('Item name', { ns: 'monitoring' }),
      value: <Typography.Text strong>{get(itemData, 'name')}</Typography.Text>
    },
    {
      parameter: t('Description', { ns: 'monitoring' }),
      value: <Typography.Text>{get(itemData, 'description')}</Typography.Text>
    },
    {
      parameter: t('Item value', { ns: 'monitoring' }),
      value: (
        <Typography.Text>
          {get(valueData, 'value') ? (
            <Typography.Text type="success" strong>
              {get(valueData, 'value')} {get(itemData, 'units')}
            </Typography.Text>
          ) : (
            <Typography.Text type="danger">{t('No data', { ns: 'monitoring' })}</Typography.Text>
          )}
        </Typography.Text>
      )
    },
    {
      parameter: t('Clock', { ns: 'monitoring' }),
      value: (
        <Typography.Text>
          {get(valueData, 'clock') ? (
            <Typography.Text type="warning" strong>
              {formatDateTime(get(valueData, 'clock'))}
            </Typography.Text>
          ) : (
            <Typography.Text type="danger">{t('No data', { ns: 'monitoring' })}</Typography.Text>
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

export default Item;
