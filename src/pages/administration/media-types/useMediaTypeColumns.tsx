import { Button, Typography, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import { MediaTypeMethods } from 'api/Methods';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import MediaTypeTest from './_components/MediaTypeTest';

type ColumnsType = TableProps['columns'];

export const useMediaTypeColumns = ({
  defaultFilters,
  refetch
}: {
  defaultFilters: Record<string, any>;
  refetch: any;
}): ColumnsType => {
  const { t } = useTranslation();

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
        title: t('Name'),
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
        title: t('Type'),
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
              return <Typography.Text>{t('Email')}</Typography.Text>;
            case '1':
              return <Typography.Text>{t('Script')}</Typography.Text>;
            case '2':
              return <Typography.Text>{t('SMS')}</Typography.Text>;
            case '4':
              return <Typography.Text>{t('Webhook')}</Typography.Text>;
            default:
              return null;
          }
        }
      },
      {
        title: t('Status'),
        dataIndex: 'status',
        render: (status, row) => {
          switch (status) {
            case '0':
              return (
                <Typography.Text
                  type="success"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleToggleProxyStatus(row.mediatypeid, status)}>
                  {t('Enabled')}
                </Typography.Text>
              );
            case '1':
              return (
                <Typography.Text
                  type="danger"
                  style={{ cursor: 'pointer' }}
                  onClick={() => handleToggleProxyStatus(row.mediatypeid, status)}>
                  {t('Disabled')}
                </Typography.Text>
              );
            default:
              return null;
          }
        }
      },
      {
        title: t('Used in actions'),
        dataIndex: 'actions',
        render: (actions, item) => <div>{getActionsHtml(actions, item.mediatypeid)}</div>
      },
      {
        title: t('Details'),
        dataIndex: 'details',
        render: (_, item) => getDetailsHtml(item)
      },
      {
        title: t('Action'),
        dataIndex: 'status',
        render: (status, item) => {
          return (
            <>
              <MediaTypeTest mediatypeid={get(item, 'mediatypeid', '')} disabled={status !== '0'} />
            </>
          );
        }
      }
    ],
    [defaultFilters]
  );
};
