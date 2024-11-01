import type { MenuProps } from 'antd';
import { Dropdown, Flex, Spin, Tag, Typography, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import { ScriptMethods } from 'api/Methods';
import useOptions from 'hooks/api/useOptions';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useDiscoveoryColumns = ({ defaultFilters }: any): ColumnsType => {
  const [filters, setFilters] = useState();

  const { search } = useLocation();

  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  return useMemo(
    () => [
      {
        title: t('Discovery rule', { ns: 'monitoring' }),
        dataIndex: 'drules',
        render: (value) => <>{get(value[0], 'name')}</>
      },
      {
        title: t('Monitored host', { ns: 'monitoring' }),
        dataIndex: 'dhosts',
        render: (value) => <>{get(value[0], 'name')}</>
      },
      {
        title: t('IP', { ns: 'monitoring' }),
        dataIndex: 'ip',
        key: 'ip',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('ip', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (value) => <>{value}</>
      },
      {
        title: t('ICMP ping', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status, item) => (
          <>
            {status === '1' ? (
              <Tag color="error">{durationCounter(get(item, 'lastdown'))}</Tag>
            ) : (
              <Tag color="success">{durationCounter(get(item, 'lastup'))}</Tag>
            )}
          </>
        )
      },
      {
        title: t('Status', { ns: 'monitoring' }),
        dataIndex: 'status',
        render: (status) => {
          switch (status) {
            case '0':
              return <Tag color="success">{t('Service up', { ns: 'monitoring' })}</Tag>;
            case '1':
              return <Tag color="error">{t('Service down', { ns: 'monitoring' })}</Tag>;
            case 'unknown':
              return <Tag>{t('Unknown', { ns: 'monitoring' })}</Tag>;
          }
        }
      }
    ],
    [filters, search]
  );
};

import { durationCounter } from 'utils/time-formatter';
