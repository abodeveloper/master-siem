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
        title: t('Severity', { ns: 'monitoring' }),
        dataIndex: 'priority',
        render: (severity) => <SeverityTag severity={severity} />
      },
      {
        title: t('Value', { ns: 'configuration' }),
        dataIndex: 'value',
        render: (value) => {
          switch (value) {
            case '0':
              return (
                <Typography.Text type="success">{t('OK', { ns: 'configuration' })}</Typography.Text>
              );
            case '1':
              return (
                <Typography.Text type="danger">
                  {t('PROBLEM', { ns: 'configuration' })}
                </Typography.Text>
              );
          }
        }
      },
      {
        title: t('Name', { ns: 'configuration' }),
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
                pathname: `/configuration/hosts/triggers/update/${get(item, 'triggerid', '')}`
              }}>
              {`${get(item, 'hosts[0].host')}:  ${name}`}
            </Link>
          );
        }
      },
      {
        title: t('Operational data', { ns: 'configuration' }),
        dataIndex: 'opdata',
        render: (value) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Expression', { ns: 'configuration' }),
        dataIndex: 'expression',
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

const SeverityTag = ({ severity }: { severity: string }) => {
  const { severityName, severityColor } = useSeverityInfo({ severity });
  return <Tag color={severityColor}>{severityName}</Tag>;
};
