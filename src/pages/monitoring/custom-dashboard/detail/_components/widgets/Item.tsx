import { Card, Spin, Typography } from 'antd';
import { get } from 'lodash';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { formatValueWithUnits } from 'utils/format-value-with-units';
import { formatDateTime } from 'utils/time-formatter';
import useItemValue from '../hooks/useItemValue';

const { Text, Title } = Typography;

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

  const {
    data: { itemData, valueData },
    isLoading
  } = useItemValue(widgetData);

  if (isLoading) {
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
        <Spin size="large" />
      </div>
    );
  }

  const hostName = get(itemData, 'hosts[0].host') || '-';
  const itemName = get(itemData, 'name') || '-';
  const value = get(valueData, 'value');
  const units = get(itemData, 'units') || '';
  const clock = get(valueData, 'clock');

  console.log(clock);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}>
      <Card
        bordered={false}
        style={{
          flex: 1,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}
        bodyStyle={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: 16
        }}>
        <div
          style={{
            flex: 1,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            gap: 24
          }}>
          {/* Host va Item nomlari */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 8 }}>
              <Text type="secondary">{t('Host')}:</Text>
              <Text strong>{hostName}</Text>
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
              <Text type="secondary">{t('Item')}:</Text>
              <Text strong>{itemName}</Text>
            </div>
          </div>

          {/* Qiymat */}
          <div>
            {value ? (
              <Title level={2} style={{ marginBottom: 0, fontWeight: 700 }}>
                {formatValueWithUnits(value, units)}
              </Title>
            ) : (
              <Title level={3} style={{ color: '#ff4d4f', marginBottom: 0, fontWeight: 700 }}>
                {t('No data')}
              </Title>
            )}
          </div>

          {/* Sana va vaqt */}
          <div>
            <Text type="warning" strong style={{ fontSize: 16 }}>
              {formatDateTime(clock)}
            </Text>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Item;
