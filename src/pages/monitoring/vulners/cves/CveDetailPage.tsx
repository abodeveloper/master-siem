import { Col, Row, Typography } from 'antd';
import ApiService from 'api/ApiService';
import { UserMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get, isArray, isEmpty } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useDetailBreadcrumbItems } from './breadcrumbs/useDetailBreadcrumbItems';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';

const StyledPage = styled.div``;

const CveDetailPage = () => {
  const { t } = useTranslation();

  const { id } = useParams();

  const { data, isLoading } = useQuery({
    queryKey: ['cve-one', id],
    queryFn: () =>
      ApiService.AnyRequest('nmap.search_cve', {
        cve_name: id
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
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('CVE', { ns: 'monitoring' })}</CustomTitle>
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
      </Row>
    </StyledPage>
  );
};

export default CveDetailPage;
