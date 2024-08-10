import { Tag, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useHostGroupsColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'configuration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '10%',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/host-groups/update/${get(item, 'groupid', '')}`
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
        render: (hosts, item) => {
          return (
            <>
              {!isEmpty(hosts) ? (
                <Link
                  to={{
                    pathname: '/monitoring/hosts',
                    search: `?groupids=${JSON.stringify([item.groupid])}`
                  }}>
                  {t('Hosts', { ns: 'configuration' })} {hosts?.length}
                </Link>
              ) : (
                <span>{t('Hosts', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      },
      {
        title: t('Templates', { ns: 'configuration' }),
        dataIndex: 'templates',
        render: (templates, item) => {
          return (
            <>
              {!isEmpty(templates) ? (
                <Link
                  to={{
                    pathname: '/configuration/templates',
                    search: `?groupids=${JSON.stringify([item.groupid])}`
                  }}>
                  {t('Templates', { ns: 'configuration' })} {templates?.length}
                </Link>
              ) : (
                <span>{t('Templates', { ns: 'configuration' })}</span>
              )}
            </>
          );
        }
      }
      // {
      //   title: t('Tags', { ns: 'configuration' }),
      //   dataIndex: 'inheritedTags',
      //   width: 400,
      //   render: (inheritedTags) => (
      //     <>
      //       {inheritedTags?.map((item: any, index: number) => (
      //         <Tag key={index} style={{ marginBottom: '5px' }}>
      //           {item.tag}: {item.value}
      //         </Tag>
      //       ))}
      //     </>
      //   )
      // }
    ],
    [filters, search]
  );
};
