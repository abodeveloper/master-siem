import { type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

type ColumnsType = TableProps['columns'];

export const useHostInventoryColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Host', { ns: 'inventory' }),
        dataIndex: 'name'
      },
      {
        title: t('Group', { ns: 'inventory' }),
        dataIndex: 'groups',
        render: (groups) => {
          const namesString = groups.map((item: any) => item.name).join(', ');
          return <>{namesString}</>;
        }
      },
      {
        title: t('Name', { ns: 'inventory' }),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'name', '')}</>;
        }
      },
      {
        title: t('Type', { ns: 'inventory' }),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'type', '')}</>;
        }
      },
      {
        title: t('OS', { ns: 'inventory' }),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'os', '')}</>;
        }
      },
      {
        title: t('Serial number A', { ns: 'inventory' }),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'serialno_a', '')}</>;
        }
      },
      {
        title: t('Tag', { ns: 'inventory' }),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'tag', '')}</>;
        }
      },
      {
        title: t('MAC address A', { ns: 'inventory' }),
        dataIndex: 'inventory',
        render: (value) => {
          return <>{get(value, 'macaddress_a', '')}</>;
        }
      }
    ],
    [defaultFilters]
  );
};
