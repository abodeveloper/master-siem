import { type TableProps } from 'antd';
import useAuditResource from 'hooks/options/useAuditResourcesAndActions';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { formatDateTime } from 'utils/time-formatter';

type ColumnsType = TableProps['columns'];

export const useAuditColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  const { RESOURCE_TYPES, ACTIONS } = useAuditResource();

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
        title: t('User', { ns: 'reports' }),
        dataIndex: 'username'
      },
      {
        title: t('IP', { ns: 'reports' }),
        dataIndex: 'ip'
      },
      {
        title: t('Resource', { ns: 'reports' }),
        dataIndex: 'resourcetype',
        render: (value) => {
          const item = RESOURCE_TYPES?.find(
            (i: { label: string; value: string }) => i?.value == value
          );
          return <>{get(item, 'label', '')}</>;
        }
      },
      {
        title: t('Resource name', { ns: 'reports' }),
        dataIndex: 'resourcename'
      },
      {
        title: t('Resource ID', { ns: 'reports' }),
        dataIndex: 'resourceid'
      },
      {
        title: t('User ID', { ns: 'reports' }),
        dataIndex: 'userid'
      },
      {
        title: t('Action', { ns: 'reports' }),
        dataIndex: 'action',
        render: (value) => {
          const item = ACTIONS?.find((i: { label: string; value: string }) => i?.value == value);
          return <>{get(item, 'label', '')}</>;
        }
      },
      {
        title: t('Recordset ID', { ns: 'reports' }),
        dataIndex: 'recordsetid'
      },
      {
        title: t('Details', { ns: 'reports' }),
        dataIndex: 'details'
      }
    ],
    [filters, search]
  );
};
