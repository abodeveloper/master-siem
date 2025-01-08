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
        title: t('Name', { ns: 'configuration' }),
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
        title: t('Width', { ns: 'configuration' }),
        dataIndex: 'width',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Height', { ns: 'configuration' }),
        dataIndex: 'height',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Type', { ns: 'configuration' }),
        dataIndex: 'graphtype',
        render: (value) => {
          const typeMap: Record<string, any> = {
            '0': t('Normal', { ns: 'configuration' }),
            '1': t('Stacked', { ns: 'configuration' }),
            '2': t('Pie', { ns: 'configuration' }),
            '3': t('Exploded', { ns: 'configuration' })
          };
          return (
            <Typography.Text>
              {typeMap[value] || t('Unknown', { ns: 'configuration' })}
            </Typography.Text>
          );
        }
      },
      {
        title: t('Info', { ns: 'configuration' }),
        dataIndex: 'info',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      }
    ],
    [defaultFilters]
  );
};
