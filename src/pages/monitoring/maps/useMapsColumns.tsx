import { Flex, type TableProps } from 'antd';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useMapsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'monitoring' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '10%',
        render: (value, item, index) => {
          return (
            <>{value}</>
            //<NavLink to={`/monitoring/maps/update-map-topology/${item.sysmapid}`}>{value}</NavLink>
          );
        }
      },
      {
        title: t('Height', { ns: 'monitoring' }),
        dataIndex: 'height',
        key: 'height'
      },
      {
        title: t('Width', { ns: 'monitoring' }),
        dataIndex: 'width',
        key: 'width'
      },
      {
        title: t('Actions', { ns: 'monitoring' }),
        dataIndex: 'sysmapid',
        render: (value, item, index) => {
          return (
            <Flex gap={'middle'}>
              <NavLink to={`/monitoring/maps/update/${item.sysmapid}`}>
                {t('Properties', { ns: 'monitoring' })}
              </NavLink>
              <NavLink to={`/monitoring/maps/constructor/${item.sysmapid}`}>
                {t('Constructor', { ns: 'monitoring' })}
              </NavLink>
            </Flex>
          );
        }
      }
    ],
    [defaultFilters]
  );
};
