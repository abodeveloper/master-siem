import { RiPieChartLine } from '@remixicon/react';
import { Popover, Tag } from 'antd';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import CveInfoModal from '../../cves/_components/CveInfoModal';
import useVulnerabilityReport from '../hooks/useVulnerabilityReport';
import CardWrapper from './CardWrapper';
import { formatString } from 'utils/helper-return-tsx';

interface PropsInterface {
  rangeFields: {
    time_from: string | number;
    time_till: string | number;
  };
}

const VulnerabilityReport: React.FC<PropsInterface> = ({ rangeFields }) => {
  const { t } = useTranslation();

  const { data, isLoading } = useVulnerabilityReport(rangeFields);

  const columns = [
    {
      title: t('Name', { ns: 'monitoring' }),
      dataIndex: 'cve',
      width: '10%',
      render: (cve) => {
        return (
          <>
            <CveInfoModal cve_id={get(cve, 'name')} />
          </>
        );
      }
    },
    {
      title: t('Host name', { ns: 'monitoring' }),
      dataIndex: 'interface',
      render: (a) => {
        return <>{get(a, 'ip')}</>;
      }
    },
    {
      title: t('Severity', { ns: 'monitoring' }),
      dataIndex: 'cve',
      render: (cve) => {
        const severity = get(cve, 'severity_level');

        switch (severity) {
          case 'none':
            return <Tag color="#9DC3E6">{t('None')}</Tag>;
          case 'low':
            return (
              <Tag color="#FFFF66" style={{ color: '#000' }}>
                {t('Low')}
              </Tag>
            );
          case 'medium':
            return <Tag color="#FEC002">{t('Medium')}</Tag>;
          case 'high':
            return <Tag color="#FF6600">{t('High')}</Tag>;
          case 'critical':
            return <Tag color="#FE0100">{t('Critical')}</Tag>;
          default:
            return '';
        }
      }
    },
    {
      title: t('Description', { ns: 'monitoring' }),
      dataIndex: 'cve',
      width: 400,
      render: (cve) => {
        const description = String(get(cve, 'source.description', ''));

        const displayText = String(description)?.slice(0, 80);
        const isTruncated = String(description)?.length > 80;

        return isTruncated ? (
          <Popover
            key={description}
            content={
              <div style={{ width: '400px', maxHeight: '400px', overflow: 'auto' }}>
                {formatString(description)}
              </div>
            }>
            {formatString(displayText, true)}
          </Popover>
        ) : (
          <>{formatString(description)}</>
        );
      }
    },
    {
      title: t('Status', { ns: 'monitoring' }),
      dataIndex: 'status',
      render: (status) => {
        switch (status) {
          case 'unknown yet':
            return <Tag color="#9DC3E6">{t('Unknown yet')}</Tag>;
          default:
            return <Tag color="#9DC3E6">{status}</Tag>;
        }
      }
    }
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
