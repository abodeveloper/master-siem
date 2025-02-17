import { RiCheckFill, RiCloseFill } from '@remixicon/react';
import { Tag, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import { get } from 'lodash';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { Link } from 'react-router-dom';
import { handleSuccessNotification } from 'utils/helper';
import CveInfoModal from './_components/CveInfoModal';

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
        dataIndex: 'cve',
        width: '10%',
        render: (cve) => {
          return (
            <>
              <CveInfoModal cve_id={cve} />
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
                <Tag color="#FFFF66" style={{ color: '#000' }}>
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
        dataIndex: 'host_name',
        render: (value) => {
          return <>{value}</>;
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
        dataIndex: 'first_created_at',
        render: (value) => {
          return <>{value?.slice(0, 16)}</>;
        }
      },
      {
        title: t('Updated at', { ns: 'monitoring' }),
        dataIndex: 'last_created_at',
        render: (value) => {
          return <>{value?.slice(0, 16)}</>;
        }
      },
      {
        title: t('Rescan', { ns: 'monitoring' }),
        dataIndex: 'cve',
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
