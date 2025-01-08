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
        title: t('Name', { ns: 'configuration' }),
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
        title: t('Number of steps', { ns: 'configuration' }),
        dataIndex: 'steps',
        render: (items, item) => {
          return <>{!isEmpty(items) && <>{items.length}</>}</>;
        }
      },
      {
        title: t('Interval', { ns: 'configuration' }),
        dataIndex: 'delay',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Attempts', { ns: 'configuration' }),
        dataIndex: 'retries',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Authentication', { ns: 'configuration' }),
        dataIndex: 'authentication',
        render: (value) => {
          const typeMap: Record<string, any> = {
            '0': t('None', { ns: 'configuration' }),
            '1': t('basic HTTP authentication', { ns: 'configuration' }),
            '2': t('NTLM authentication', { ns: 'configuration' })
          };
          return (
            <Typography.Text>
              {typeMap[value] || t('Unknown', { ns: 'configuration' })}
            </Typography.Text>
          );
        }
      },
      {
        title: t('HTTP proxy', { ns: 'configuration' }),
        dataIndex: 'http_proxy',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Status', { ns: 'configuration' }),
        dataIndex: 'status',
        render: (value) => {
          switch (value) {
            case '0':
              return (
                <Typography.Text type="success">
                  {t('Enabled', { ns: 'configuration' })}
                </Typography.Text>
              );
            case '1':
              return (
                <Typography.Text type="danger">
                  {t('Disabled', { ns: 'configuration' })}
                </Typography.Text>
              );
          }
        }
      },
      {
        title: t('Tags', { ns: 'configuration' }),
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
