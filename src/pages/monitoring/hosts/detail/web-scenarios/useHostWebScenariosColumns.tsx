import { Tag, Typography, type TableProps } from 'antd';
import { isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { findSortOrderIndex } from 'utils/helper';
import { durationCounter } from 'utils/time-formatter';
type ColumnsType = TableProps['columns'];

export const useHostWebScenariosColumns = ({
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
              {/* <Link
                to={{
                  pathname: `/configuration/hosts/update/${get(item, 'hostid', '')}`
                }}>
                {name}
              </Link> */}
              {name}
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
        title: t('Last check', { ns: 'configuration' }),
        dataIndex: 'nextcheck',
        render: (value) => {
          return (
            <>
              {durationCounter(value)} 
            </>
          );
        }
      },
      {
        title: t('Status', { ns: 'configuration' }),
        dataIndex: 'check_status',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      // {
      //   title: t('Status', { ns: 'configuration' }),
      //   dataIndex: 'check_status',
      //   render: (value) => {
      //     switch (value) {
      //       case 'ok':
      //         return (
      //           <Typography.Text type="success">{t('OK', { ns: 'configuration' })}</Typography.Text>
      //         );
      //       case '1':
      //         return (
      //           <Typography.Text type="danger">
      //             {t('Disabled', { ns: 'configuration' })}
      //           </Typography.Text>
      //         );
      //     }
      //   }
      // },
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
