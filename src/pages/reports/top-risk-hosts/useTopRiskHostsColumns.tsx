import { Tag, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type ColumnsType = TableProps['columns'];

export const useTopRiskHostsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  const getRiskMeta = (score: number) => {
    if (score === 0) {
      return { name: t('None'), color: '#9DC3E6', score };
    }
    if (score > 0 && score <= 39.9) {
      return { name: t('Low'), color: '#FFFF66', score };
    }
    if (score > 39.9 && score <= 69.9) {
      return { name: t('Medium'), color: '#FEC002', score };
    }
    if (score > 69.9 && score <= 89.9) {
      return { name: t('High'), color: '#FF6600', score };
    }
    if (score > 89.9) {
      return { name: t('Critical'), color: '#FE0100', score };
    }
    return { name: t('Unknown'), color: '#C8C8C8', score };
  };

  return useMemo(
    () => [
      {
        title: t('Host'),
        dataIndex: 'host',
        render: (value, row) => {
          const id = get(row, 'id');

          return <>{value}</>;
        }
      },
      {
        title: t('Open port count'),
        dataIndex: 'open_port_count',
        render: (value) => {
          return <>{value}</>;
        }
      },
      {
        title: t('Critical CVE count'),
        dataIndex: 'critical_cve_count',
        render: (value) => {
          return <>{value}</>;
        }
      },
      {
        title: t('Risc score'),
        dataIndex: 'risk_score',
        render: (value) => {
          const risk_score = getRiskMeta(value);

          return (
            <Tag color={risk_score.color} style={{ color: 'black' }}>
              {risk_score.name} - {risk_score.score}
            </Tag>
          );
        }
      }
    ],
    [defaultFilters]
  );
};
