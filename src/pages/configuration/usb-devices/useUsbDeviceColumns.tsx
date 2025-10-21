import { type TableProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type ColumnsType = TableProps['columns'];

export const useUsbDeviceColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Name'),
        dataIndex: 'gname',
        render: (value) => <>{value}</>
      },
      {
        title: t('Device ID'),
        dataIndex: 'device_id',
        render: (value) => <>{value}</>
      },
      // {
      //   title: t('Device type'),
      //   dataIndex: 'device_type',
      //   render: (value) => <>{value}</>
      // },
      {
        title: t('Media type'),
        dataIndex: 'media_type',
        render: (value) => <>{value}</>
      },
      {
        title: t('Manufacturer'),
        dataIndex: 'manufacturer',
        render: (value) => <>{value}</>
      },
      {
        title: t('Description'),
        dataIndex: 'description',
        render: (value) => <>{value}</>
      }
    ],
    [defaultFilters]
  );
};
