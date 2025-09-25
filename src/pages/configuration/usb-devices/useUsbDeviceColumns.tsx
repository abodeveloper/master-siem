import { type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useUsbDeviceColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Vendor name'),
        dataIndex: 'vendor_name',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/usb-devices/update/${get(item, 'id', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Serial number'),
        dataIndex: 'serial_number',
        render: (value) => <>{value}</>
      }
    ],
    [defaultFilters]
  );
};
