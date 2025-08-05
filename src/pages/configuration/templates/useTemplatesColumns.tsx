import { Tag, type TableProps } from 'antd';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useTemplatesColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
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
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/templates/update/${get(item, 'templateid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Hosts'),
        dataIndex: 'hosts',
        render: (items, item) => {
          return (
            <>
              {items > 0 ? (
                <Link
                  to={{
                    pathname: '/configuration/hosts',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Hosts')} {items}
                </Link>
              ) : (
                <span>{t('Hosts')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Items'),
        dataIndex: 'items',
        render: (items, item) => {
          return (
            <>
              {items > 0 ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/items',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Items')} {items}
                </Link>
              ) : (
                <span>{t('Items')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Triggers'),
        dataIndex: 'triggers',
        render: (items, item) => {
          return (
            <>
              {items > 0 ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/triggers',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Triggers')} {items}
                </Link>
              ) : (
                <span>{t('Triggers')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Graphs'),
        dataIndex: 'graphs',
        render: (items, item) => {
          return (
            <>
              {items > 0 ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/graphs',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Graphs')} {items}
                </Link>
              ) : (
                <span>{t('Graphs')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Discovery'),
        dataIndex: 'discoveries',
        render: (items, item) => {
          return (
            <>
              {items > 0 ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/discovery-rules',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Discovery')} {items}
                </Link>
              ) : (
                <span>{t('Discovery')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Web'),
        dataIndex: 'httpTests',
        render: (items, item) => {
          return (
            <>
              {items > 0 ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/web-scenarios',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Web')} {items}
                </Link>
              ) : (
                <span>{t('Web')}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Tags'),
        dataIndex: 'tags',
        width: 400,
        render: (inheritedTags) => (
          <>
            {inheritedTags?.map((item: any, index: number) => (
              <Tag key={index} style={{ marginBottom: '5px' }}>
                {item.tag}: {item.value}
              </Tag>
            ))}
          </>
        )
      }
    ],
    [defaultFilters]
  );
};
