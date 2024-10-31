import { Table, Tag, Tooltip, Typography } from 'antd';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import useActionLog from '../hooks/useActionLog';
import { formatDateTime } from 'utils/time-formatter';
import { get } from 'lodash';
import { RiErrorWarningFill } from '@remixicon/react';

interface PropsInterface {
  widgetData: {
    name: string;
    type: string;
    fields: {
      value: string;
      name: string;
      type: string;
    }[];
  };
}

const ActionLog: React.FC<PropsInterface> = ({ widgetData }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useActionLog(widgetData);

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Time', { ns: 'monitoring' }),
        dataIndex: 'clock',
        render: (clock: string) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('Type', { ns: 'monitoring' }),
        dataIndex: 'mediatype'
      },
      {
        title: t('Action', { ns: 'monitoring' }),
        dataIndex: ['alert', 'name'],
        render: (value: string) => <>{value}</>
      },
      {
        title: t('Recipient', { ns: 'monitoring' }),
        dataIndex: ['user'],
        render: (user: object) => <>{get(user, 'username')}</>
      },
      {
        title: t('Message', { ns: 'reports' }),
        dataIndex: 'message',
        render: (message: string, row: object) => {
          const problemString = message;

          const lines = problemString.split('\r\n');

          return (
            <div>
              <Typography.Title level={5}>{t('Subject')}:</Typography.Title>
              <p>{get(row, 'subject', '').replaceAll(/Zabbix|ZABBIX|zabbix/g, 'SIEM')}</p>
              <Typography.Title level={5}>{t('Message')}:</Typography.Title>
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
        render: (error: string) => (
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
    [widgetData]
  );

  return (
    <>
      <Table columns={DATA_COLUMNS} dataSource={data} loading={isLoading} pagination={false} />
    </>
  );
};

export default ActionLog;
