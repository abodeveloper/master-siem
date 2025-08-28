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

  const { scan_id, port } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ['host-one', scan_id],
    queryFn: () =>
      ApiService.AnyRequest('nmap_v2.host_scans_info', {
        scan_id: scan_id,
        port: port
      })
  });

  const BREADCRUMB_ITEMS = useDetailBreadcrumbItems({
    data: data,
    loading: isLoading
  });

  const DATA = [
    {
      parameter: t('ID'),
      value: <>{get(data, 'scan_id')}</>
    },
    {
      parameter: t('Host name'),
      value: <>{get(data, 'hostname')}</>
    },
    {
      parameter: t('IP'),
      value: <>{get(data, 'ip')}</>
    },
    {
      parameter: t('Protocol'),
      value: <>{get(data, 'protocol')}</>
    },
    {
      parameter: t('Host state'),
      value: <>{get(data, 'state')}</>
    },
    {
      parameter: t('Reason'),
      value: <>{get(data, 'reason')}</>
    },
    {
      parameter: t('Reason TTL'),
      value: <>{get(data, 'reason_ttl')}</>
    },
    {
      parameter: t('Cve count'),
      value: <>{get(data, 'cves', []).length}</>
    }
  ];

  const DATA_COLUMNS = [
    {
      title: t('Parameter'),
      dataIndex: 'parameter',
      width: '10%'
    },
    {
      title: t('Value'),
      dataIndex: 'value'
    }
  ];

  const DATA_COLUMNS_CVE = useMemo(
    () => [
      {
        title: t('Name'),
        dataIndex: 'name',
        width: '10%',
        render: (name: string, item) => {

          const source_id = get(item, 'source_id');

          return (
            <>
              <CveInfoModal cve_id={source_id} source={source_id} name={name} />
            </>
          );
        }
      },
      {
        title: t('Severity'),
        dataIndex: 'severity',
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
        title: t('Type'),
        dataIndex: 'type'
      },
      {
        title: t('Is exploit'),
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
          <CustomTitle>{t('Vulner host')}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <CustomDataTable
            rowKey={'id'}
            columns={DATA_COLUMNS}
            dataSource={DATA}
            loading={isLoading}
            showNumbers={false}
            showHeader={false}
          />
        </Col>
        <Col span={24}>
          <CustomDataTable
            rowKey={'id'}
            columns={DATA_COLUMNS_CVE}
            dataSource={get(data, 'cves', [])}
            loading={isLoading}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

export default VulnerHostDetailPage;
