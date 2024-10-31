import { RiErrorWarningFill } from '@remixicon/react';
import { Typography, type TableProps, Tooltip, Tag } from 'antd';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useActionLogColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Time', { ns: 'reports' }),
        dataIndex: 'clock',
        key: 'clock',
        width: '10%',
        render: (clock) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('Action', { ns: 'reports' }),
        dataIndex: 'action',
        render: (value) => {
          return <>{get(value, 'name')}</>;
        }
      },
      {
        title: t('Type', { ns: 'reports' }),
        dataIndex: 'alerttype',
        render: (value) => {
          switch (value) {
            case '0':
              return <>{t('Message')}</>;
            case '1':
              return <>{t('Remote command')}</>;
          }
        }
      },
      {
        title: t('Recipient', { ns: 'reports' }),
        dataIndex: 'user',
        render: (value) => {
          return <>{get(value, 'username')}</>;
        }
      },
      {
        title: t('Message', { ns: 'reports' }),
        dataIndex: 'message',
        render: (message, row) => {
          const problemString = message;

          const lines = problemString.split('\r\n');

          return (
            <div>
              <Typography.Title level={5}>{t('Subject:')}</Typography.Title>
              <p>{get(row, 'subject', '').replaceAll(/Zabbix|ZABBIX|zabbix/g, 'SIEM')}</p>
              <Typography.Title level={5}>{t('Message:')}</Typography.Title>
              <div>
                {lines?.map((line: any, index: number) => (
                  <p key={index}>{line.replaceAll(/Zabbix|ZABBIX|zabbix/g, 'SIEM')}</p>
                ))}
              </div>
            </div>
          );
        }
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status: string) => {
          switch (status) {
            case '0':
              return <Tag color="success">{t('Message not sent', { ns: 'monitoring' })}</Tag>;
            case '1':
              return <Tag color="success">{t('Message sent', { ns: 'monitoring' })}</Tag>;
            case '2':
              return (
                <Tag color="error">
                  {t('Failed after a number of retries', { ns: 'monitoring' })}
                </Tag>
              );
            case '3':
              return (
                <Tag color="success">
                  {t('New alert is not yet processed by alert manager', { ns: 'monitoring' })}
                </Tag>
              );
          }
        }
      },
      {
        title: t('Info', { ns: 'monitoring' }),
        dataIndex: 'error',
        render: (error) => (
          <>
            {error && (
              <Tooltip title={error} color={'red'}>
                <RiErrorWarningFill color="red" />
              </Tooltip>
            )}
          </>
        )
      }
    ],
    [filters, search]
  );
};
