import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods, HttpTestMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import { get, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useLocation, useSearchParams } from 'react-router-dom';
import styled from 'styled-components';
import config from 'utils/config';
import { paramsStrToObj } from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useWebsColumns } from './useWebsColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  severities: string[];
  groupids: string[];
  templateids: string[];
  name: string;
  ip: string;
  dns: string;
  port: string;
  status: string | number;
  type: string | number;
};

const WebsPage = () => {
  const { t } = useTranslation();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    groupids: searchParams.get('groupids')
      ? JSON.parse(String(searchParams.get('groupids')))
      : null,
    hostids: searchParams.get('hostids') ? JSON.parse(String(searchParams.get('hostids'))) : null
  };

  const defaultFilters = {
    output: 'extend',
    selectTags: 'extend',
    selectHosts: 'extend',
    selectSteps: 'extend',

    //filters

    ...(get(filterFields, 'groupids') && {
      groupids: isEmpty(get(filterFields, 'groupids')) ? null : get(filterFields, 'groupids')
    }),
    ...(get(filterFields, 'hostids') && {
      hostids: isEmpty(get(filterFields, 'hostids')) ? null : get(filterFields, 'hostids')
    }),

    //pagination
    page: searchParams.get('page') ? searchParams.get('page') : 1,
    limit: searchParams.get('limit') ? searchParams.get('limit') : config.DEFAULT_PAGE_SIZE,

    // sort
    sortfield: searchParams.get('sortfield')
      ? JSON.parse(String(searchParams.get('sortfield')))
      : ['name'],
    sortorder: searchParams.get('sortorder')
      ? JSON.parse(String(searchParams.get('sortorder')))
      : ['DESC']
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['web-monitoring', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest(HttpTestMethods.httpTestGetWithPagination, defaultFilters),
    select: (response) => {
      return {
        data: get(response, 'data', {}),
        pagination: get(response, 'pagination', {})
      };
    }
  });

  useEffect(() => {
    refetch();
  }, [search]);

  const methods = useForm<FilterFormData>({
    defaultValues: filterFields as Partial<FilterFormData>
  });

  const { handleSubmit, reset } = methods;

  useEffect(() => {
    reset(filterFields);
  }, [search]);

  const onReset = () => {
    setSearchParams((params) => {
      // Create a new URLSearchParams object to preserve only necessary parameters
      const preservedParams = new URLSearchParams();

      // Preserve the 'page' parameter if it exists
      if (params.has('page')) {
        preservedParams.set('page', String(params.get('page')));
      }

      // Preserve the 'limit' parameter or set it to the default value
      preservedParams.set('limit', params.get('limit') || String(config.DEFAULT_PAGE_SIZE));

      return preservedParams;
    });
    reset();
  };

  const onSubmit = async (values: FilterFormData): Promise<void> => {
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null) {
        if (Array.isArray(value)) {
          searchParams.set(key, JSON.stringify(value));
        } else {
          searchParams.set(key, String(value));
        }
      }
    }
    searchParams.set('page', '1');
    setSearchParams(searchParams);
  };

  const DATA_COLUMNS = useWebsColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Web monitoring', { ns: 'monitoring' })}</CustomTitle>
            <Flex gap="middle">
              <FilterButton onClick={() => setFilterOpen(true)} />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'httptestid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading || isRefetching}
            pagination={{
              current: defaultFilters.page,
              pageSize: defaultFilters.limit,
              total: TOTAL_COUNT
            }}
            setSelectedRowKeys={setSelectedRowKeys}
            selectedRowKeys={selectedRowKeys}
          />
          <CustomFilterDrawer
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
            onFinish={handleSubmit(onSubmit)}
            onReset={onReset}
            loading={isLoading}
            disabled={isLoading || isRefetching}>
            <FormProvider {...methods}>
              <FilterForm />
            </FormProvider>
          </CustomFilterDrawer>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default WebsPage;
