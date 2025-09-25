import { type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useUsbDeviceGroupColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Group name'),
        dataIndex: 'name',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/usb-device-groups/update/${get(item, 'id', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Device count'),
        dataIndex: 'device_count',
        render: (value) => <>{value}</>
      }
    ],
    [defaultFilters]
  );
};
