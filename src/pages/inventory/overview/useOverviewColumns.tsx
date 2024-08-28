import { type TableProps } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useOverviewColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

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
    [filters, search]
  );
};
