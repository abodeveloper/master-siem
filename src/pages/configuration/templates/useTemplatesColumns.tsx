import { Tag, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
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
        title: t('Name', { ns: 'configuration' }),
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
        title: t('Hosts', { ns: 'configuration' }),
        dataIndex: 'hosts',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/monitoring/hosts',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Hosts', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Hosts', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Items', { ns: 'configuration' }),
        dataIndex: 'items',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/items',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Items', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Items', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Triggers', { ns: 'configuration' }),
        dataIndex: 'triggers',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/triggers',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Triggers', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Triggers', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Graphs', { ns: 'configuration' }),
        dataIndex: 'graphs',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/graphs',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Graphs', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Graphs', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Discovery', { ns: 'configuration' }),
        dataIndex: 'discoveries',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/discovery-rules',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Discovery', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Discovery', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Web', { ns: 'configuration' }),
        dataIndex: 'httpTests',
        render: (items, item) => {
          return (
            <>
              {!isEmpty(items) ? (
                <Link
                  to={{
                    pathname: '/configuration/templates/web-scenarios',
                    search: `?templateids=${JSON.stringify([item.templateid])}`
                  }}>
                  {t('Web', { ns: 'configuration' })} {items?.length}
                </Link>
              ) : (
                <span>{t('Web', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Tags', { ns: 'configuration' }),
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
