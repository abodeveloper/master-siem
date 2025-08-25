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
        title: t('Name'),
        dataIndex: 'cve',
        width: '10%',
        render: (cve) => {
          const cve_id = get(cve, 'id', '');
          const name = get(cve, 'name', '');
          const source = get(cve, 'source', '');
          const source_id = get(source, 'id', '');
          return (
            <>
              <CveInfoModal cve_id={source_id} source={source} name={name} />
            </>
          );
        }
      },
      {
        title: t('Severity'),
        dataIndex: 'cve',
        render: (value) => {
          const CVES = Number(get(value, 'severity', 0));

          switch (true) {
            case CVES == 0:
              return (
                <Tag color="#9DC3E6">
                  {t('None')} - {CVES}
                </Tag>
              );
            case CVES > 0 && CVES <= 3.9:
              return (
                <Tag color="#FFFF66" style={{ color: '#000' }}>
                  {t('Low')} - {CVES}
                </Tag>
              );
            case CVES > 3.9 && CVES <= 6.9:
              return (
                <Tag color="#FEC002">
                  {t('Medium')} - {CVES}
                </Tag>
              );
            case CVES > 6.9 && CVES <= 8.9:
              return (
                <Tag color="#FF6600">
                  {t('High')} - {CVES}
                </Tag>
              );
            case CVES > 8.9:
              return (
                <Tag color="#FE0100">
                  {t('Critical')} - {CVES}
                </Tag>
              );
            default:
              return '';
          }
        }
      },
      {
        title: t('Type'),
        dataIndex: 'cve',
        render: (cve) => {
          const type = get(cve, 'type', 'Unknown');
          return <>{type}</>;
        }
      },
      {
        title: t('Is exploit'),
        dataIndex: 'cve',
        width: 80,
        render: (value) => {
          const isExploit = get(value, 'is_exploit', null);

          switch (isExploit) {
            case true:
              return <RiCheckFill color="green" size={20} />;
            case false:
              return <RiCloseFill color="red" size={20} />;
          }
        }
      },
      {
        title: t('IP'),
        dataIndex: 'interface',
        render: (value) => {
          const hostIp = get(value, 'ip', '');

          return <Link to={`/monitoring/vulners/vulner-hosts/?host_ip=${hostIp}`}>{hostIp}</Link>;
        }
      },
      {
        title: t('Host name'),
        dataIndex: 'interface',
        render: (value) => {
          const hostName = get(value, 'host.name', '');

          return <>{hostName}</>;
        }
      },
      {
        title: t('Port'),
        dataIndex: 'port',
        width: 60
      },
      {
        title: t('Solved'),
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
        title: t('Created at'),
        dataIndex: 'created_at',
        render: (value) => {
          return (
            <>
              {value?.slice(0, 10)} {value?.slice(11, 19)}
            </>
          );
        }
      },
      {
        title: t('Updated at'),
        dataIndex: 'updated_at',
        render: (value) => {
          return (
            <>
              {value?.slice(0, 10)} {value?.slice(11, 19)}
            </>
          );
        }
      },
      {
        title: t('Rescan'),
        dataIndex: 'cve',
        render: (cveId: string, item) => {
          const ip = get(item, 'interface.ip');
          const port = get(item, 'port');
          return (
            <CustomButton
              size="middle"
              type="primary"
              style={{ width: '100%' }}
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
