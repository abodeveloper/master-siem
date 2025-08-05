import { Typography, type TableProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useAvailabilityReportColumns = ({
  defaultFilters
}: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Hosts'),
        dataIndex: 'host_name'
      },
      {
        title: t('Name'),
        dataIndex: 'description',
        render: (value) => {
          return <>{value}</>;
        }
      },
      {
        title: t('Problems'),
        dataIndex: 'problems',
        render: (value) => {
          return <Typography.Text type="danger">{value}</Typography.Text>;
        }
      },
      {
        title: t('Ok'),
        dataIndex: 'ok',
        render: (value) => {
          return <Typography.Text type="success">{value}</Typography.Text>;
        }
      },
      {
        title: t('Graph'),
        dataIndex: 'triggerid',
        render: (triggerid) => {
          return <Link to={`/reports/availability-report/${triggerid}`}>{t('Show')}</Link>;
        }
      }
    ],
    [defaultFilters]
  );
};
