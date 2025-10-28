import { Table, Spin } from 'antd';
import { get, uniqBy } from 'lodash';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { formatDateTime } from 'utils/time-formatter';
import usePlainText from '../hooks/usePlainText';

interface PropsInterface {
  widgetData: {
    name: string;
    type: string;
    fields: {
      value: string;
      name: string;
      type: string;
      style?: number; // 0 yoki 1
    }[];
  };
}

const PlainText: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();
  const { data, isLoading } = usePlainText(widgetData);

  const styleType = Number(widgetData?.fields?.find((f) => f.name === 'style')?.value || 0);

  const valueData = get(data, 'valueData', []);

  // style=0 bo‘lsa oddiy jadval
  const DATA_COLUMNS = [
    {
      title: t('Timestamp'),
      dataIndex: 'clock',
      render: (value: string) => <>{formatDateTime(value)}</>,
      width: 160,
      fixed: 'left' as const
    },
    {
      title: t('Host'),
      dataIndex: 'item',
      render: (value: any) => <>{get(value, 'hosts[0].name')}</>
    },
    {
      title: t('Item name'),
      dataIndex: 'item',
      render: (value: any) => <>{get(value, 'name')}</>
    },
    {
      title: t('Description'),
      dataIndex: 'item',
      render: (value: any) => <>{get(value, 'description')}</>
    },
    {
      title: t('Value'),
      dataIndex: 'value',
      render: (value: string, row: any) => (
        <>
          {value} {get(row, 'item.units')}
        </>
      )
    }
  ];

  // style=1 bo‘lsa — pivot (timestamp | item1 | item2 ...)
  const pivotData = useMemo(() => {
    if (styleType !== 1) return null;

    // barcha unikal itemlarni aniqlaymiz
    const items = uniqBy(
      valueData.map((v: any) => get(v, 'item.name')),
      (n) => n
    );

    // timestamp bo‘yicha guruhlaymiz
    const grouped: Record<string, any> = {};
    valueData.forEach((entry: any) => {
      const ts = entry.clock;
      if (!grouped[ts]) grouped[ts] = { clock: ts };
      grouped[ts][get(entry, 'item.name')] = `${entry.value} ${get(entry, 'item.units') || ''}`;
    });

    // columns va dataSource yasaymiz
    const columns = [
      {
        title: t('Timestamp'),
        dataIndex: 'clock',
        render: (v: string) => formatDateTime(v),
        fixed: 'left' as const,
        width: 160
      },
      ...items.map((name) => ({
        title: name,
        dataIndex: name,
        render: (v: any) => v || '-'
      }))
    ];

    const dataSource = Object.values(grouped);
    return { columns, dataSource };
  }, [valueData, styleType, t]);

  if (isLoading) return <Spin />;

  // style = 0
  if (styleType === 0) {
    return (
      <Table
        rowKey="clock"
        columns={DATA_COLUMNS}
        dataSource={valueData}
        loading={isLoading}
        pagination={false}
        scroll={{ x: true }}
      />
    );
  }

  // style = 1 (pivot jadval)
  return (
    <Table
      rowKey="clock"
      columns={pivotData?.columns || []}
      dataSource={pivotData?.dataSource || []}
      pagination={false}
      scroll={{ x: true }}
    />
  );
};

export default PlainText;
