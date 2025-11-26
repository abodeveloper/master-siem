import { Tag, Typography, type TableProps } from 'antd';
import useSeverityInfo from 'hooks/helpers/useSeverityInfo';
import { get, isEmpty } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useHostTriggersColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  return useMemo(
    () => [
      {
        title: t('Severity'),
        dataIndex: 'priority',
        render: (severity) => <SeverityTag severity={severity} />
      },
      {
        title: t('Value'),
        dataIndex: 'value',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text type="success">{t('OK')}</Typography.Text>;
            case '1':
              return <Typography.Text type="danger">{t('PROBLEM')}</Typography.Text>;
          }
        }
      },
      {
        title: t('Name'),
        dataIndex: 'description',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('description', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        //width: '10%',
        render: (name, item) => {
          return (
            <Link
              to={{
                pathname: `/configuration/hosts/triggers/${get(item, 'hosts[0].hostid', '')}/update/${get(item, 'triggerid', '')}`
              }}>
              {`${get(item, 'hosts[0].host')}:  ${name}`}
            </Link>
          );
        }
      },
      {
        title: t('Operational data'),
        dataIndex: 'opdata',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Expression'),
        dataIndex: 'expression',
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

const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};
