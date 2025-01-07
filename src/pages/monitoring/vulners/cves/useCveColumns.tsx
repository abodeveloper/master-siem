import { RiCheckFill, RiErrorWarningLine } from '@remixicon/react';
import { Flex, type TableProps } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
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
          return (
            <>
              <Link
                to={{
                  pathname: `/monitoring/vulners/cves/${get(item, 'cve_id')}`
                }}>
                {get(item, 'cve_id')}
              </Link>
            </>
          );
        }
      },
      {
        title: t('Severity', { ns: 'monitoring' }),
        dataIndex: 'cvss',
        render: (value) => {
          const CVES = Number(value);

          const Box = ({ color }: { color: string }) => {
            return <div style={{ padding: '4px', background: color }}></div>;
          };

          switch (true) {
            case CVES == 0:
              return (
                <Flex align="center" gap={'5px'}>
                  <Box color="#8B909E" />
                  <Box color="#8B909E" />
                  <Box color="#8B909E" />
                  <Box color="#8B909E" />
                  <span style={{ marginLeft: '10px' }}>{t('None')}</span>
                </Flex>
              );
            case CVES > 0 && CVES <= 3.9:
              return (
                <Flex align="center" gap={'5px'}>
                  <Box color="#FF0038" />
                  <Box color="#8B909E" />
                  <Box color="#8B909E" />
                  <Box color="#8B909E" />
                  <span style={{ marginLeft: '10px' }}>{t('Low')}</span>
                </Flex>
              );
            case CVES > 3.9 && CVES <= 6.9:
              return (
                <Flex align="center" gap={'5px'}>
                  <Box color="#FF0038" />
                  <Box color="#FF0038" />
                  <Box color="#8B909E" />
                  <Box color="#8B909E" />
                  <span style={{ marginLeft: '10px' }}>{t('Medium')}</span>
                </Flex>
              );
            case CVES > 6.9 && CVES <= 8.9:
              return (
                <Flex align="center" gap={'5px'}>
                  <Box color="#FF0038" />
                  <Box color="#FF0038" />
                  <Box color="#FF0038" />
                  <Box color="#8B909E" />
                  <span style={{ marginLeft: '10px' }}>{t('High')}</span>
                </Flex>
              );
            case CVES > 8.9:
              return (
                <Flex align="center" gap={'5px'}>
                  <Box color="#FF0038" />
                  <Box color="#FF0038" />
                  <Box color="#FF0038" />
                  <Box color="#FF0038" />
                  <span style={{ marginLeft: '10px' }}>{t('Critical')}</span>
                </Flex>
              );
            default:
              return '';
          }
        }
      },
      {
        title: t('CVSS', { ns: 'monitoring' }),
        dataIndex: 'cvss'
      },
      {
        title: t('Type', { ns: 'monitoring' }),
        dataIndex: 'type'
      },
      {
        title: t('Is Exploit', { ns: 'monitoring' }),
        dataIndex: 'is_exploit',
        render: (value) => {
          return <>{value == true ? 'true' : 'false'}</>;
        }
      },
      {
        title: t('IP', { ns: 'monitoring' }),
        dataIndex: 'host_ip',
        render: (value, item) => {
          return (
            <Link
              to={`/monitoring/vulner-hosts/${get(item, 'hostname[0].id')}/${get(item, 'port')}`}>
              {value}
            </Link>
          );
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
        dataIndex: 'port'
      },
      {
        title: t('Solved', { ns: 'monitoring' }),
        dataIndex: 'solved',
        render: (value) => {
          switch (value) {
            case true:
              return <RiCheckFill color="green" size={20} />;
            case false:
              return <RiErrorWarningLine color="red" size={20} />;
          }
        }
      },
      {
        title: t('Created at', { ns: 'monitoring' }),
        dataIndex: 'created_at'
      },
      {
        title: t('Updated at', { ns: 'monitoring' }),
        dataIndex: 'updated_at'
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
