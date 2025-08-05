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
        title: t('Name'),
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
          return <NavLink to={`/monitoring/maps/problems/${item.sysmapid}`}>{value}</NavLink>;
        }
      },
      {
        title: t('Height'),
        dataIndex: 'height',
        key: 'height'
      },
      {
        title: t('Width'),
        dataIndex: 'width',
        key: 'width'
      },
      {
        title: t('Actions'),
        dataIndex: 'sysmapid',
        render: (value, item, index) => {
          return (
            <Flex gap={'middle'}>
              <NavLink to={`/monitoring/maps/update/${item.sysmapid}`}>{t('Properties')}</NavLink>
              <NavLink to={`/monitoring/maps/constructor/${item.sysmapid}`}>
                {t('Constructor')}
              </NavLink>
            </Flex>
          );
        }
      }
    ],
    [defaultFilters]
  );
};
