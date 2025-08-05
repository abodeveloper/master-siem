import { type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useHostInventoryColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Host'),
        dataIndex: 'name',
        width: '10%',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/inventory/hosts/${get(item, 'hostid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Group'),
        dataIndex: 'groups',
        render: (groups) => {
          const namesString = groups.map((item: any) => item.name).join(', ');
          return <>{namesString}</>;
        }
      },
      {
        title: t('Name'),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'name', '')}</>;
        }
      },
      {
        title: t('Type'),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'type', '')}</>;
        }
      },
      {
        title: t('OS'),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'os', '')}</>;
        }
      },
      {
        title: t('Serial number A'),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'serialno_a', '')}</>;
        }
      },
      {
        title: t('Tag'),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'tag', '')}</>;
        }
      },
      {
        title: t('MAC address A'),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'macaddress_a', '')}</>;
        }
      }
    ],
    [defaultFilters]
  );
};
