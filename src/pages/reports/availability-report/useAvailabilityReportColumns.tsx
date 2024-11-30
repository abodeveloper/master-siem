import { Typography, type TableProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type ColumnsType = TableProps['columns'];

export const useAvailabilityReportColumns = ({
  defaultFilters
}: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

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
    [defaultFilters]
  );
};
