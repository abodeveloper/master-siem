import { RiCheckFill, RiCloseFill } from '@remixicon/react';
import { Tag, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomInfoModal from 'components/molecules/custom-info-modal/CustomInfoModal';
import { get } from 'lodash';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import { handleSuccessNotification } from 'utils/helper';

type ColumnsType = TableProps['columns'];

export const useCveColumns = ({ defaultFilters }: Record<string, any>): ColumnsType => {
  const { t } = useTranslation();

  const [loadingId, setLoadingId] = useState<string | null>(null);

  const rescanMutate = useMutation({
    mutationFn: ({ ip, port }: { ip: string; port: string }) =>
      ApiService.AnyRequest('nmap.rescan_host_port', { ip, port }),
    mutationKey: ['rescan-cve'],
    onSuccess: () => {
      handleSuccessNotification(t('Please wait, sent for scanning !') as string);
    },
    onError: (error: any) => {
      console.log('Error updating media type status:', error);
    },
    onSettled: () => {
      setLoadingId(null); // Rescan tugagandan so'ng loadingId ni tozalash
    }
  });

  const handleRescan = (ip: string, port: string, cveId: string) => {
    setLoadingId(cveId); // Faol elementni yuklash holatiga o'rnatish
    rescanMutate.mutate({ ip, port });
  };

  return useMemo(
    () => [
      {
        title: t('Name', { ns: 'monitoring' }),
        dataIndex: 'hostname',
        width: '10%',
        render: (hostname, item) => {
          const data = get(item, 'cve_info', {});

          const DATA = [
            {
              parameter: t('ID', { ns: 'monitoring' }),
              value: <>{get(data, 'id')}</>
            },
            {
              parameter: t('Name', { ns: 'monitoring' }),
              value: <>{get(data, 'name')}</>
            },
            {
              parameter: t('Description', { ns: 'monitoring' }),
              value: <>{get(data, 'description')}</>
            },
            {
              parameter: t('References', { ns: 'monitoring' }),
              value: <>{get(data, 'references')}</>
            },
            {
              parameter: t('Phase', { ns: 'monitoring' }),
              value: <>{get(data, 'phase')}</>
            },
            {
              parameter: t('Votes', { ns: 'monitoring' }),
              value: <>{get(data, 'votes')}</>
            },
            {
              parameter: t('Comments', { ns: 'monitoring' }),
              value: <>{get(data, 'comments')}</>
            },
            {
              parameter: t('Status', { ns: 'monitoring' }),
              value: <>{get(data, 'status')}</>
            }
          ];

          const DATA_COLUMNS = [
            {
              title: t('Parameter', { ns: 'monitoring' }),
              dataIndex: 'parameter',
              width: '10%'
            },
            {
              title: t('Value', { ns: 'monitoring' }),
              dataIndex: 'value'
            }
          ];

          return (
            <>
              {data ? (
                <CustomInfoModal
                  width={1200}
                  trigger={
                    <Tag color="processing" style={{ cursor: 'pointer' }}>
                      {get(item, 'cve_id')}
                    </Tag>
                  }
                  content={
                    <>
                      <CustomDataTable rowKey={'id'} columns={DATA_COLUMNS} dataSource={DATA} />
                    </>
                  }
                />
              ) : (
                <Tag>{get(item, 'cve_id')}</Tag>
              )}
            </>
          );
        }
      },
      {
        title: t('Severity', { ns: 'monitoring' }),
        dataIndex: 'cvss',
        render: (value) => {
          const CVES = Number(value);

          switch (true) {
            case CVES == 0:
              return (
                <Tag color="#9DC3E6">
                  {t('None')} - {value}
                </Tag>
              );
            case CVES > 0 && CVES <= 3.9:
              return (
                <Tag color="#FFFF66">
                  {t('Low')} - {value}
                </Tag>
              );
            case CVES > 3.9 && CVES <= 6.9:
              return (
                <Tag color="#FEC002">
                  {t('Medium')} - {value}
                </Tag>
              );
            case CVES > 6.9 && CVES <= 8.9:
              return (
                <Tag color="#FF6600">
                  {t('High')} - {value}
                </Tag>
              );
            case CVES > 8.9:
              return (
                <Tag color="#FE0100">
                  {t('Critical')} - {value}
                </Tag>
              );
            default:
              return '';
          }
        }
      },
      {
        title: t('Type', { ns: 'monitoring' }),
        dataIndex: 'type'
      },
      {
        title: t('Is exploit', { ns: 'monitoring' }),
        dataIndex: 'is_exploit',
        width: 80,
        render: (value) => {
          switch (value) {
            case true:
              return <RiCheckFill color="green" size={20} />;
            case false:
              return <RiCloseFill color="red" size={20} />;
          }
        }
      },
      {
        title: t('IP', { ns: 'monitoring' }),
        dataIndex: 'host_ip',
        render: (value, item) => {
          return <Link to={`/monitoring/vulners/vulner-hosts/?host_ip=${value}`}>{value}</Link>;
        }
      },
      {
        title: t('Host name', { ns: 'monitoring' }),
        dataIndex: 'hostname',
        render: (value) => {
          return <>{get(value[0], 'name')}</>;
        }
      },
      {
        title: t('Port', { ns: 'monitoring' }),
        dataIndex: 'port',
        width: 60
      },
      {
        title: t('Solved', { ns: 'monitoring' }),
        dataIndex: 'solved',
        render: (value) => {
          switch (value) {
            case true:
              return <Tag color="success">{t('Resolved')}</Tag>;
            case false:
              return <Tag color="error">{t('Unresolved')}</Tag>;
          }
        }
      },
      {
        title: t('Created at', { ns: 'monitoring' }),
        dataIndex: 'created_at',
        render: (value) => {
          return <>{value?.slice(0, 16)}</>;
        }
      },
      {
        title: t('Updated at', { ns: 'monitoring' }),
        dataIndex: 'updated_at',
        render: (value) => {
          return <>{value?.slice(0, 16)}</>;
        }
      },
      {
        title: t('Rescan', { ns: 'monitoring' }),
        dataIndex: 'cve_id',
        render: (cveId: string, item) => {
          const ip = get(item, 'host_ip');
          const port = get(item, 'port');
          return (
            <CustomButton
              size="middle"
              type="primary"
              style={{ width: '80px' }}
              loading={loadingId === cveId}
              disabled={loadingId === cveId}
              onClick={() => handleRescan(ip, port, cveId)}>
              {t('Rescan')}
            </CustomButton>
          );
        }
      }
    ],
    [defaultFilters, loadingId]
  );
};
