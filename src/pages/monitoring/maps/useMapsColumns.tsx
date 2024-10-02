import { Flex, type TableProps } from 'antd';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';

type ColumnsType = TableProps['columns'];

export const useMapsColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'monitoring' }),
        dataIndex: 'name',
        width: '10%',
        render: (value, item, index) => {
          return (
            <NavLink to={`/monitoring/maps/update-map-topology/${item.sysmapid}`}>{value}</NavLink>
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
              <NavLink to={`/monitoring/maps/${item.sysmapid}`}>
                {t('Properties', { ns: 'monitoring' })}
              </NavLink>
              <NavLink to={`/monitoring/maps/${item.sysmapid}`}>
                {t('Constructor', { ns: 'monitoring' })}
              </NavLink>
            </Flex>
          );
        }
      }
    ],
    [filters, search]
  );
};
