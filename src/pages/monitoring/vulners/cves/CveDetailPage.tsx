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
      parameter: t('ID'),
      value: <>{get(data, 'id')}</>
    },
    {
      parameter: t('Name'),
      value: <>{get(data, 'name')}</>
    },
    {
      parameter: t('Description'),
      value: <>{get(data, 'description')}</>
    },
    {
      parameter: t('References'),
      value: <>{get(data, 'references')}</>
    },
    {
      parameter: t('Phase'),
      value: <>{get(data, 'phase')}</>
    },
    {
      parameter: t('Votes'),
      value: <>{get(data, 'votes')}</>
    },
    {
      parameter: t('Comments'),
      value: <>{get(data, 'comments')}</>
    },
    {
      parameter: t('Status'),
      value: <>{get(data, 'status')}</>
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

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('CVE')}</CustomTitle>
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
      </Row>
    </StyledPage>
  );
};

export default CveDetailPage;
