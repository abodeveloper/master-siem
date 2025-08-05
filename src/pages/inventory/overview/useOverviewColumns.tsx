import { type TableProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type ColumnsType = TableProps['columns'];

export const useOverviewColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Field'),
        dataIndex: 'inventory_field'
      },
      {
        title: t('Host count'),
        dataIndex: 'host_count'
      }
    ],
    [defaultFilters]
  );
};
