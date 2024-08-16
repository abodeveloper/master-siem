import { Tag, type TableProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useTriggersColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Host', { ns: 'reports' }),
        dataIndex: 'hosts',
        render: (hosts) => {
          return <>{get(hosts[0], 'name', '')}</>;
        }
      },
      {
        title: t('Trigger', { ns: 'reports' }),
        dataIndex: 'description',
        render: (description) => {
          return <>{description.replaceAll(/Zabbix|ZABBIX|zabbix/g, 'SIEM')}</>;
        }
      },
      {
        title: t('Severity', { ns: 'reports' }),
        dataIndex: 'priority',
        render: (severity) => <SeverityTag severity={severity} />
      },
      {
        title: t('Number of status changes', { ns: 'reports' }),
        dataIndex: 'cnt_event'
      }
    ],
    [filters, search]
  );
};

const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};
