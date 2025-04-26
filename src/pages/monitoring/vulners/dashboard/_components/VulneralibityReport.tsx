import { RiCheckFill, RiCloseFill, RiPieChartLine } from '@remixicon/react';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { useTranslation } from 'react-i18next';
import useOsFamilies from '../hooks/useOsFamilies';
import CardWrapper from './CardWrapper';
import { Tag } from 'antd';
import { Link } from 'react-router-dom';
import CveInfoModal from '../../cves/_components/CveInfoModal';

interface PropsInterface {
  rangeFields: {
    time_from: string;
    time_till: string;
  };
}

const VulnerabilityReport: React.FC<PropsInterface> = () => {
  const { t } = useTranslation();

  const { isLoading } = useOsFamilies();

  const data = [
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '0A8CA57C-ED38-5301-A03A-C841BD3082EC',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:57',
      last_created_at: '2025-03-26 12:16:06'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '0F9B3655-C7D4-55A9-8EB5-2EAD9CEAB180',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:56',
      last_created_at: '2025-03-26 12:16:05'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '0E9294FD-6B44-503A-84C2-C6E76E53B0B7',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:57',
      last_created_at: '2025-03-26 12:16:05'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '0FC4BE81-312B-51F4-9D9B-66D8B5C093CD',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:56',
      last_created_at: '2025-03-26 12:16:04'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '108E1D25-1F7E-534C-97CD-3F6045E32B98',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:56',
      last_created_at: '2025-03-26 12:16:03'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '11F020AC-F907-5606-8805-0516E06160EE',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:56',
      last_created_at: '2025-03-26 12:16:03'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: 'CVE-74BE-5320-AA3A-C376C8E3A992',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:56',
      last_created_at: '2025-03-26 12:16:02'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '1337DAY-ID-39674',
      is_exploit: true,
      type: 'zdt',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:55',
      last_created_at: '2025-03-26 12:16:02'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '15C36683-070A-5CC1-B21F-5F0BF974D9D3',
      is_exploit: true,
      type: 'githubexploit',
      solved: false,
      cvss: '8.1',
      first_created_at: '2025-02-11 01:34:55',
      last_created_at: '2025-03-26 12:16:01'
    },
    {
      host_ip: '192.168.100.8',
      port: 22,
      host_name: 'SW-100.8',
      cve: '179F72B6-5619-52B5-A040-72F1ECE6CDD8',
      is_exploit: true,
      type: 'githubexploit',
      solved: true,
      cvss: '8.1',
      first_created_at: '2025-03-26 12:16:00',
      last_created_at: '2025-03-26 12:16:00'
    }
  ];

  const columns = [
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
  ];

  return (
    <CardWrapper
      title={t('Vulnerability Report', { ns: 'monitoring' })}
      description={t('Overview of detected vulnerabilities', { ns: 'monitoring' })}
      icon={<RiPieChartLine className="icon" />}
      loading={isLoading}>
      <CustomDataTable
        rowKey={'hostid'}
        columns={columns}
        dataSource={data}
        loading={isLoading}
        pagination={false}
        bordered={false}
      />
    </CardWrapper>
  );
};

export default VulnerabilityReport;
