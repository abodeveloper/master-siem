import { RiCheckFill, RiCloseFill } from '@remixicon/react';
import { Col, Row, Tag } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get } from 'lodash';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import CveInfoModal from '../cves/_components/CveInfoModal';
import { useDetailBreadcrumbItems } from './breadcrumbs/useDetailBreadcrumbItems';

const StyledPage = styled.div``;

const VulnerHostDetailPage = () => {
  const { t } = useTranslation();

  const { host_id, port } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ['host-one', host_id],
    queryFn: () =>
      ApiService.AnyRequest('nmap.host_details', {
        host_id: host_id,
        port: port
      })
  });

  const BREADCRUMB_ITEMS = useDetailBreadcrumbItems({
    data: data,
    loading: isLoading
  });

  const DATA = [
    {
      parameter: t('ID', { ns: 'monitoring' }),
      value: <>{get(data, 'id')}</>
    },
    {
      parameter: t('Host name', { ns: 'monitoring' }),
      value: <>{get(data, 'host_names[0].name')}</>
    },
    {
      parameter: t('IP', { ns: 'monitoring' }),
      value: <>{get(data, 'host_ip')}</>
    },
    {
      parameter: t('Protocol', { ns: 'monitoring' }),
      value: <>{get(data, 'ports[0].protocol')}</>
    },
    {
      parameter: t('Host state', { ns: 'monitoring' }),
      value: <>{get(data, 'ports[0].state')}</>
    },
    {
      parameter: t('Reason', { ns: 'monitoring' }),
      value: <>{get(data, 'ports[0].state_reason')}</>
    },
    {
      parameter: t('Reason TTL', { ns: 'monitoring' }),
      value: <>{get(data, 'ports[0].state_reason_ttl')}</>
    },
    {
      parameter: t('Cve count', { ns: 'monitoring' }),
      value: <>{get(data, 'ports[0].cves', []).length}</>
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

  const DATA_COLUMNS_CVE = useMemo(
    () => [
      {
        title: t('Name'),
        dataIndex: 'cve_id',
        width: '10%',
        render: (cve_id: string) => {
          return (
            <>
              <CveInfoModal cve_id={cve_id} />
            </>
          );
        }
      },
      {
        title: t('Severity', { ns: 'monitoring' }),
        dataIndex: 'cvss',
        render: (value: string | number) => {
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
        render: (value: boolean) => {
          switch (value) {
            case true:
              return <RiCheckFill color="green" size={20} />;
            case false:
              return <RiCloseFill color="red" size={20} />;
          }
        }
      }
    ],
    []
  );

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Vulner host', { ns: 'monitoring' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'id'}
            columns={DATA_COLUMNS}
            dataSource={DATA}
            loading={isLoading}
            showNumbers={false}
            showHeader={false}
          />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'id'}
            columns={DATA_COLUMNS_CVE}
            dataSource={get(data, 'ports[0].cves', [])}
            loading={isLoading}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

export default VulnerHostDetailPage;
