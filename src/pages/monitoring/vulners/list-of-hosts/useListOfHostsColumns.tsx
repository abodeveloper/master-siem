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
        title: t('IP'),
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
        title: t('Host name'),
        dataIndex: 'names',
        width: '10%',
        render: (names, item) => {
          return <>{get(names[0], 'name')}</>;
        }
      },
      {
        title: t('Port'),
        dataIndex: 'port'
      },
      {
        title: t('Protocol'),
        dataIndex: 'protocol'
      },
      {
        title: t('Service'),
        dataIndex: 'service'
      },
      {
        title: t('Port state'),
        dataIndex: 'state'
      },
      {
        title: t('CVE count'),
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
        title: t('Scan date'),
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
