import { Typography, type TableProps } from 'antd';
import { HostGroupMethods } from 'api/Methods';
import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { findSortOrderIndex, getLabelFromValue } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useEventCorrelationColumns = ({
  defaultFilters
}: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  const OPERATOR_TYPE_OPTIONS = [
    { label: t('equals'), value: '0' },
    { label: t('does not equal'), value: '1' },
    { label: t('contains'), value: '2' },
    { label: t('does not contain'), value: '3' }
  ];

  const CONDITION_TYPE_OPTIONS = [
    { label: t('Old event tag name'), value: '0' },
    { label: t('New event tag name'), value: '1' },
    { label: t('New event host group'), value: '2' },
    { label: t('Event tag pair'), value: '3' },
    { label: t('Old event tag value'), value: '4' },
    { label: t('New event tag value'), value: '5' }
  ];

  const { options: HOST_GROUP_OPTIONS } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {},
    options: { label: 'name', value: 'groupid' }
  });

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
                  pathname: `/configuration/event-correlation/update/${get(item, 'correlationid', '')}`
                }}>
                {name}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Conditions', { ns: 'configuration' }),
        dataIndex: 'filter',
        render: (operations) => {
          const conditions = get(operations, 'conditions', []);

          return (
            <>
              {conditions?.map((item: Record<string, any>) => {
                const type = get(item, 'type');
                const operator = get(item, 'operator');
                const groupid = get(item, 'groupid');
                const oldtag = get(item, 'oldtag');
                const newtag = get(item, 'newtag');
                const tag = get(item, 'tag');
                const value = get(item, 'value');

                switch (type) {
                  case '0':
                  case '1':
                    return (
                      <Typography.Text style={{ display: 'block' }}>
                        {getLabelFromValue(CONDITION_TYPE_OPTIONS, type)}{' '}
                        {getLabelFromValue(OPERATOR_TYPE_OPTIONS, operator)} {tag}
                      </Typography.Text>
                    );
                  case '2':
                    return (
                      <Typography.Text style={{ display: 'block' }}>
                        {getLabelFromValue(CONDITION_TYPE_OPTIONS, type)}{' '}
                        {getLabelFromValue(OPERATOR_TYPE_OPTIONS, operator)}{' '}
                        <Typography.Text italic>
                          {getLabelFromValue(HOST_GROUP_OPTIONS, groupid)}
                        </Typography.Text>
                      </Typography.Text>
                    );
                  case '3':
                    return (
                      <Typography.Text style={{ display: 'block' }}>
                        {t('Value of old event tag')}{' '}
                        <Typography.Text italic>{oldtag}</Typography.Text>{' '}
                        {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)}{' '}
                        {t('value of new event tag')}{' '}
                        <Typography.Text italic>{newtag}</Typography.Text>
                      </Typography.Text>
                    );
                  case '4':
                    return (
                      <Typography.Text style={{ display: 'block' }}>
                        {t('Value of old event tag')}{' '}
                        <Typography.Text italic>{tag}</Typography.Text>{' '}
                        {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)}{' '}
                        <Typography.Text italic>{value}</Typography.Text>
                      </Typography.Text>
                    );
                  case '5':
                    return (
                      <Typography.Text style={{ display: 'block' }}>
                        {t('Value of new event tag')}{' '}
                        <Typography.Text italic>{tag}</Typography.Text>{' '}
                        {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)}{' '}
                        <Typography.Text italic>{value}</Typography.Text>
                      </Typography.Text>
                    );
                }
              })}
            </>
          );
        }
      },
      {
        title: t('Operations', { ns: 'configuration' }),
        dataIndex: 'operations',
        render: (operations) => {
          return (
            <>
              {operations?.map((item: Record<string, any>) => {
                switch (get(item, 'type')) {
                  case '0':
                    return (
                      <div>
                        <Typography.Text>
                          {t('Close old events', { ns: 'configuration' })}
                        </Typography.Text>
                      </div>
                    );
                  case '1':
                    return (
                      <div>
                        <Typography.Text>
                          {t('Close new events', { ns: 'configuration' })}
                        </Typography.Text>
                      </div>
                    );
                }
              })}
            </>
          );
        }
      },
      {
        title: t('Status', { ns: 'configuration' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return (
                <span style={{ color: 'green' }}>{t('Enabled', { ns: 'configuration' })}</span>
              );
            case '1':
              return <span style={{ color: 'red' }}>{t('Disabled', { ns: 'configuration' })}</span>;
          }
        }
      }
    ],
    [defaultFilters]
  );
};
