import { Typography, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import { MediaTypeMethods } from 'api/Methods';
import { get } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link, useLocation } from 'react-router-dom';
import { findSortOrderIndex } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useMediaTypeColumns = ({ defaultFilters, refetch }: any): ColumnsType => {
  const [filters, setFilters] = useState();
  const { search } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    setFilters(defaultFilters);
  }, [search]);

  const getDetailsHtml = (item: any) => {
    switch (item.type) {
      case '0':
        return (
          <>
            {item.smtp_server && (
              <Typography.Text>SMTP server: {`"${item.smtp_server}"`}</Typography.Text>
            )}
            {item.smtp_helo && (
              <Typography.Text>SMTP helo: {`"${item.smtp_helo}"`}</Typography.Text>
            )}
            {item.smtp_email && (
              <Typography.Text>SMTP email: {`"${item.smtp_email}"`}</Typography.Text>
            )}
          </>
        );
      case '1':
        return (
          <>
            {item.exec_path && (
              <Typography.Text>Script name: {`"${item.exec_path}"`}</Typography.Text>
            )}
          </>
        );
      case '2':
        return (
          <>
            {item.gsm_modem && (
              <Typography.Text>GSM modem: {`"${item.gsm_modem}"`}</Typography.Text>
            )}
          </>
        );
      default:
        return null;
    }
  };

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

  const handleToggleProxyStatus = (mediatypeid: string, status: string) => {
    changeStatusMutate.mutate({ mediatypeid, status: status === '1' ? '0' : '1' });
  };

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'administration' }),
        dataIndex: 'name',
        // sorter: {
        //   multiple: 1
        // },
        // defaultSortOrder: `${findSortOrderIndex('name', filters)}` as
        //   | 'ascend'
        //   | 'descend'
        //   | undefined,
        width: '10%',
        render: (name, item) => (
          <Link
            to={{
              pathname: `/administration/media-types/update/${get(item, 'mediatypeid', '')}`
            }}>
            {name}
          </Link>
        )
      },
      {
        title: t('Type', { ns: 'administration' }),
        dataIndex: 'type',
        // sorter: {
        //   multiple: 2
        // },
        // defaultSortOrder: `${findSortOrderIndex('type', filters)}` as
        //   | 'ascend'
        //   | 'descend'
        //   | undefined,
        render: (value) => {
          switch (value) {
            case '0':
              return <Typography.Text>{t('Email', { ns: 'administration' })}</Typography.Text>;
            case '1':
              return <Typography.Text>{t('Script', { ns: 'administration' })}</Typography.Text>;
            case '2':
              return <Typography.Text>{t('SMS', { ns: 'administration' })}</Typography.Text>;
            case '4':
              return <Typography.Text>{t('Webhook', { ns: 'administration' })}</Typography.Text>;
            default:
              return null;
          }
        }
      },
      {
        title: t('Status', { ns: 'administration' }),
        dataIndex: 'status',
        render: (status, row) => {
          switch (status) {
            case '0':
              return (
                <Typography.Text
                  type="success"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleToggleProxyStatus(row.mediatypeid, status)}>
                  {t('Enabled', { ns: 'administration' })}
                </Typography.Text>
              );
            case '1':
              return (
                <Typography.Text
                  type="danger"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleToggleProxyStatus(row.mediatypeid, status)}>
                  {t('Disabled', { ns: 'administration' })}
                </Typography.Text>
              );
            default:
              return null;
          }
        }
      },
      {
        title: t('Used in actions', { ns: 'administration' }),
        dataIndex: 'actions',
        render: (actions, item) => <div>{getActionsHtml(actions, item.mediatypeid)}</div>
      },
      {
        title: t('Details', { ns: 'administration' }),
        dataIndex: 'details',
        render: (_, item) => getDetailsHtml(item)
      },
      {
        title: t('Action', { ns: 'administration' }),
        dataIndex: 'status',
        render: (status) => {
          return <>{status === '0' ? 'Test active' : 'Test'}</>;
        }
      }
    ],
    [filters, search, t]
  );
};
