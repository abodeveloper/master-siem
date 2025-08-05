import { Typography, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import { MediaTypeMethods } from 'api/Methods';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';
import { formatString } from 'utils/helper-return-tsx';

type ColumnsType = TableProps['columns'];

export const useScriptColumns = ({
  defaultFilters,
  refetch
}: {
  defaultFilters: Record<string, any>;
  refetch: any;
}): ColumnsType => {
  const { t } = useTranslation();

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
        title: t('Name'),
        dataIndex: 'name',
        sorter: {
          multiple: 1
        },
        defaultSortOrder: `${findSortOrderIndex('name', defaultFilters)}` as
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
        title: t('Scope'),
        dataIndex: 'scope',
        render: (value) => {
          switch (value) {
            case '1':
              return <Typography.Text>{t('Action operation')}</Typography.Text>;
            case '2':
              return <Typography.Text>{t('Manual host action')}</Typography.Text>;
            case '4':
              return <Typography.Text>{t('Manual event action')}</Typography.Text>;
          }
        }
      },
      // {
      //   title: t('Used in actions'),
      //   dataIndex: 'actions',
      //   render: (actions, item) => <div>{getActionsHtml(actions, item.mediatypeid)}</div>
      // },
      {
        title: t('Type'),
        dataIndex: 'type',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text>{t('Script')}</Typography.Text>;
            case '1':
              return <Typography.Text>{t('IPMI')}</Typography.Text>;
            case '2':
              return <Typography.Text>{t('SSH')}</Typography.Text>;
            case '3':
              return <Typography.Text>{t('Telnet')}</Typography.Text>;
            case '5':
              return <Typography.Text>{t('Webhook')}</Typography.Text>;
            default:
              return null;
          }
        }
      },
      {
        title: t('Execute on'),
        dataIndex: 'execute_on',
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text>{t('SIEM agent')}</Typography.Text>;
            case '1':
              return <Typography.Text>{t('SIEM server')}</Typography.Text>;
            case '2':
              return <Typography.Text>{t('SIEM server (proxy)')}</Typography.Text>;
          }
        }
      },
      {
        title: t('Commands'),
        dataIndex: 'command',
        render: (value) => <Typography.Text code>{formatString(value)}</Typography.Text>
      },
      {
        title: t('User group'),
        dataIndex: 'usrgrp',
        render: (value: object | null) => <div>{value == null ? t('All') : get(value, 'name')}</div>
      },
      {
        title: t('Host group'),
        dataIndex: 'groups',
        render: (groups, item) => (
          <div>{get(item, 'groupid') == '0' ? t('All') : get(groups[0], 'name')}</div>
        )
      },
      {
        title: t('Host access'),
        dataIndex: 'host_access',
        render: (value) => {
          switch (value) {
            case '2':
              return <Typography.Text>{t('Read')}</Typography.Text>;
            case '3':
              return <Typography.Text>{t('Write')}</Typography.Text>;
          }
        }
      }
    ],
    [defaultFilters]
  );
};
