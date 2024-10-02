import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useDetailBreadcrumbItems } from './breadcrumbs/useDetailBreadcrumbItems';
import { useCveColumns } from '../cves/useCveColumns';
import { useMemo } from 'react';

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
        title: t('Name', { ns: 'monitoring' }),
        dataIndex: 'cve_id',
        width: '15%',
        render: (value, item) => {
          return <>{value}</>;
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
