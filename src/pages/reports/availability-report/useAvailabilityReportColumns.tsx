import { Typography, type TableProps } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useAvailabilityReportColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Hosts', { ns: 'reports' }),
        dataIndex: 'host_name'
      },
      {
        title: t('Name', { ns: 'reports' }),
        dataIndex: 'description',
        render: (value) => {
          return <>{value}</>;
        }
      },
      {
        title: t('Problems', { ns: 'reports' }),
        dataIndex: 'problems',
        render: (value) => {
          return <Typography.Text type="danger">{value}</Typography.Text>;
        }
      },
      {
        title: t('Ok', { ns: 'reports' }),
        dataIndex: 'ok',
        render: (value) => {
          return <Typography.Text type="success">{value}</Typography.Text>;
        }
      },
      {
        title: t('Graph', { ns: 'reports' }),
        dataIndex: 'graph',
        render: (value) => {
          return <Typography.Text>{t('Show', { ns: 'reports' })}</Typography.Text>;
        }
      }
    ],
    [filters, search]
  );
};
