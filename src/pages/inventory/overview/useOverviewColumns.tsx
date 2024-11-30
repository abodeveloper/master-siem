import { type TableProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type ColumnsType = TableProps['columns'];

export const useOverviewColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Field', { ns: 'inventory' }),
        dataIndex: 'inventory_field'
      },
      {
        title: t('Host count', { ns: 'inventory' }),
        dataIndex: 'host_count'
      }
    ],
    [defaultFilters]
  );
};
