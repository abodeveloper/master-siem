import { Typography, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import { MediaTypeMethods } from 'api/Methods';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { formatString } from 'utils/helper-return-tsx';

type ColumnsType = TableProps['columns'];

export const useScriptColumns = ({ defaultFilters, refetch }: any): ColumnsType => {
  const [filters, setFilters] = useState();
  const { search } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  const getActionsHtml = (actions: any, mediatypeid: string) => {
    if (!actions || actions.length === 0) {
      return null;
    }

    let filteredActions = actions.filter((i: any) =>
      i.operations.some((operation: any) => operation?.opmessage?.mediatypeid === mediatypeid)
    );
    filteredActions = filteredActions.map((item: any) => item.name);

    return filteredActions.length > 0 ? filteredActions.join(', ') : null;
  };

  const changeStatusMutate = useMutation({
    mutationFn: ({ mediatypeid, status }: { mediatypeid: string; status: string }) =>
      ApiService.AnyRequest(MediaTypeMethods.mediaTypeUpdate, { mediatypeid, status }),
    mutationKey: ['enabled-disabled-mediatype'],
    onSuccess: () => {
      console.log('Media type status updated successfully');
      refetch();
    },
    onError: (error: any) => {
      console.log('Error updating media type status:', error);
    }
  });

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'administration' }),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        width: '10%',
        render: (name, item) => (
          <Link
            to={{
              pathname: `/administration/scripts/update/${get(item, 'scriptid', '')}`
            }}>
            {name}
          </Link>
        )
      },
      {
        title: t('Scope', { ns: 'administration' }),
        dataIndex: 'scope',
        render: (value) => {
          switch (value) {
            case '1':
              return (
                <Typography.Text>{t('Action operation', { ns: 'administration' })}</Typography.Text>
              );
            case '2':
              return (
                <Typography.Text>
                  {t('Manual host action', { ns: 'administration' })}
                </Typography.Text>
              );
            case '4':
              return (
                <Typography.Text>
                  {t('Manual event action', { ns: 'administration' })}
                </Typography.Text>
              );
          }
        }
      },
      // {
      //   title: t('Used in actions', { ns: 'administration' }),
      //   dataIndex: 'actions',
      //   render: (actions, item) => <div>{getActionsHtml(actions, item.mediatypeid)}</div>
      // },
      {
        title: t('Type', { ns: 'administration' }),
        dataIndex: 'type',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text>{t('Script', { ns: 'administration' })}</Typography.Text>;
            case '1':
              return <Typography.Text>{t('IPMI', { ns: 'administration' })}</Typography.Text>;
            case '2':
              return <Typography.Text>{t('SSH', { ns: 'administration' })}</Typography.Text>;
            case '3':
              return <Typography.Text>{t('Telnet', { ns: 'administration' })}</Typography.Text>;
            case '5':
              return <Typography.Text>{t('Webhook', { ns: 'administration' })}</Typography.Text>;
            default:
              return null;
          }
        }
      },
      {
        title: t('Execute on', { ns: 'administration' }),
        dataIndex: 'execute_on',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text>{t('SIEM agent', { ns: 'administration' })}</Typography.Text>;
            case '1':
              return (
                <Typography.Text>{t('SIEM server', { ns: 'administration' })}</Typography.Text>
              );
            case '2':
              return (
                <Typography.Text>
                  {t('SIEM server (proxy)', { ns: 'administration' })}
                </Typography.Text>
              );
          }
        }
      },
      {
        title: t('Commands', { ns: 'administration' }),
        dataIndex: 'command',
        render: (value) => <Typography.Text code>{formatString(value)}</Typography.Text>
      },
      {
        title: t('User group', { ns: 'administration' }),
        dataIndex: 'usrgrp',
        render: (value: object | null) => (
          <div>{value == null ? t('All', { ns: 'administration' }) : get(value, 'name')}</div>
        )
      },
      {
        title: t('Host group', { ns: 'administration' }),
        dataIndex: 'groups',
        render: (groups, item) => (
          <div>
            {get(item, 'groupid') == '0'
              ? t('All', { ns: 'administration' })
              : get(groups[0], 'name')}
          </div>
        )
      },
      {
        title: t('Host access', { ns: 'administration' }),
        dataIndex: 'host_access',
        render: (value) => {
          switch (value) {
            case '2':
              return <Typography.Text>{t('Read', { ns: 'administration' })}</Typography.Text>;
            case '3':
              return <Typography.Text>{t('Write', { ns: 'administration' })}</Typography.Text>;
          }
        }
      }
    ],
    [filters, search, t]
  );
};
