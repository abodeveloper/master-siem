import { Tag, Typography, type TableProps } from 'antd';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
type ColumnsType = TableProps['columns'];

export const useTemplateWebScenariosColumns = ({
  defaultFilters
}: Record<string, any>): ColumnsType => {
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
        //width: '10%',
        render: (name, item) => {
          return (
            <>
              <Link
                to={{
                  pathname: `/configuration/hosts/update/${get(item, 'hostid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Number of steps'),
        dataIndex: 'steps',
        render: (items, item) => {
          return <>{!isEmpty(items) && <>{items.length}</>}</>;
        }
      },
      {
        title: t('Interval'),
        dataIndex: 'delay',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Attempts'),
        dataIndex: 'retries',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Authentication'),
        dataIndex: 'authentication',
        render: (value) => {
          const typeMap: Record<string, any> = {
            '0': t('None'),
            '1': t('basic HTTP authentication'),
            '2': t('NTLM authentication')
          };
          return <Typography.Text>{typeMap[value] || t('Unknown')}</Typography.Text>;
        }
      },
      {
        title: t('HTTP proxy'),
        dataIndex: 'http_proxy',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Status'),
        dataIndex: 'status',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text type="success">{t('Enabled')}</Typography.Text>;
            case '1':
              return <Typography.Text type="danger">{t('Disabled')}</Typography.Text>;
          }
        }
      },
      {
        title: t('Tags'),
        dataIndex: 'tags',
        width: 200,
        render: (tags) => (
          <>
            {tags?.map((item: any, index: number) => (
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
