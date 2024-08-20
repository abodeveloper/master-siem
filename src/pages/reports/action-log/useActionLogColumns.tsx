import { type TableProps } from 'antd';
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
        dataIndex: 'ip'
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
        dataIndex: 'ip'
      },
      {
        title: t('Message', { ns: 'reports' }),
        dataIndex: 'message',
        render: (message, row) => {
          const problemString = message;

          const lines = problemString.split('\r\n');

          return (
            <div>
              <h6>{t('Subject:')}</h6>
              <p>{get(row, 'subject', '').replaceAll(/Zabbix|ZABBIX|zabbix/g, 'SIEM')}</p>
              <h6>{t('Message:')}</h6>
              <div>
                {lines?.map((line: any, index: number) => (
                  <p key={index}>{line.replaceAll(/Zabbix|ZABBIX|zabbix/g, 'SIEM')}</p>
                ))}
              </div>
              <hr />
            </div>
          );
        }
      },
      {
        title: t('Status', { ns: 'reports' }),
        dataIndex: 'status',
        render: (value) => {
          switch (value) {
            case '2':
              return <>{t('Failed')}</>;
            case '1':
              return <>{t('Sent')}</>;
            case '0':
              return <>{t('Not sent')}</>;
          }
        }
      }
    ],
    [filters, search]
  );
};
