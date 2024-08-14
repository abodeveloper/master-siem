import { Tag, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useHostGroupsColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();
  const navigate = useNavigate();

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
        width: '15%',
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
        width: '10%',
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
        width: '10%',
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
      },
      {
        title: t('Members', { ns: 'configuration' }),
        dataIndex: 'members',
        width: 400,
        render: (_, item) => (
          <>
            {get(item, 'hosts', []).map((item: any, index: number) => (
              <Tag
                onClick={() => navigate(`/monitoring/hosts/update/${item.hostid}`)}
                key={index}
                color={item.status == 1 ? 'red' : 'green'}
                style={{ marginBottom: '5px', cursor: 'pointer' }}>
                {item.name}: {item.value}
              </Tag>
            ))}
            {get(item, 'templates', []).map((item: any, index: number) => (
              <Tag
                onClick={() => navigate(`/configuration/templates/update/${item.templateid}`)}
                key={index}
                style={{ marginBottom: '5px', cursor: 'pointer' }}>
                {item.name}: {item.value}
              </Tag>
            ))}
          </>
        )
      }
    ],
    [filters, search]
  );
};
