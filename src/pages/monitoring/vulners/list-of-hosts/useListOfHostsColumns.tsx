import { Tag, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useListOfHostsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('IP', { ns: 'monitoring' }),
        dataIndex: 'ip',
        width: '10%',
        render: (ip, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/monitoring/vulners/vulner-hosts/${get(item, 'id')}/${get(item, 'port')}`
                }}>
                {ip}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Host name', { ns: 'monitoring' }),
        dataIndex: 'names',
        width: '10%',
        render: (names, item) => {
          return <>{get(names[0], 'name')}</>;
        }
      },
      {
        title: t('Port', { ns: 'monitoring' }),
        dataIndex: 'port'
      },
      {
        title: t('Protocol', { ns: 'monitoring' }),
        dataIndex: 'protocol'
      },
      {
        title: t('Service', { ns: 'monitoring' }),
        dataIndex: 'service'
      },
      {
        title: t('Port state', { ns: 'monitoring' }),
        dataIndex: 'state'
      },
      {
        title: t('CVE count', { ns: 'monitoring' }),
        dataIndex: 'cve_count',
        render: (value) => {
          const has_cve = get(defaultFilters, 'has_cve', '-1');

          return (
            <>
              {has_cve == '-1' && value > 0 ? (
                <Tag color={'error'}>{value}</Tag>
              ) : (
                <div>{value}</div>
              )}
            </>
          );
        }
      },
      {
        title: t('Scan date', { ns: 'monitoring' }),
        dataIndex: 'scan_date',
        render: (value) => {
          return (
            <>
              {value.slice(0, 10)} {value.slice(11, 16)}
            </>
          );
        }
      }
    ],
    [defaultFilters]
  );
};
