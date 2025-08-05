import { Typography, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
type ColumnsType = TableProps['columns'];

export const useTemplateGraphsColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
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
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/hosts/graphs/${get(item, 'graphid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Width'),
        dataIndex: 'width',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Height'),
        dataIndex: 'height',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Type'),
        dataIndex: 'graphtype',
        render: (value) => {
          const typeMap: Record<string, any> = {
            '0': t('Normal'),
            '1': t('Stacked'),
            '2': t('Pie'),
            '3': t('Exploded')
          };
          return <Typography.Text>{typeMap[value] || t('Unknown')}</Typography.Text>;
        }
      },
      {
        title: t('Info'),
        dataIndex: 'info',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      }
    ],
    [defaultFilters]
  );
};
