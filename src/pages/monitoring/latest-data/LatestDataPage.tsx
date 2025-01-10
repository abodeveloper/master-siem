import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods, ItemMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import useFilterStore from 'store/useFilterStore';
import styled from 'styled-components';
import config from 'utils/config';
import { syncFiltersToSearchParams, syncSearchParamsToFilters } from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useLatestDataColumns } from './useLatestDataColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  hostids: string[] | null;
  groupids: string[] | null;
  name: string;
  evaltype: string;
  tags: { tag: string; value: string; operator: string }[];
};

const PAGE_KEY = 'MONITORING_LATEST_DATA';

const LatestDataPage = () => {
  const { t } = useTranslation();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { getFilters, setPageFilters } = useFilterStore();
  const storedFilters = getFilters(PAGE_KEY);

  const DEFAULT_FILTER_FORM_VALUES = {
    name: '',
    groupids: [],
    hostids: [],
    evaltype: '0',
    tags: [{ tag: '', value: '', operator: '0' }]
  };

  const DEFAULT_TABLE_VALUES = {
    page: 1,
    limit: config.DEFAULT_PAGE_SIZE,
    sortfield: ['name'],
    sortorder: ['ASC']
  };

  const FILTER_FIELDS = useMemo(() => {
    if (!DEFAULT_FILTER_FORM_VALUES) {
      throw new Error('DEFAULT_FILTER_FORM_VALUES is not defined');
    }
    const safeStoredFilters = storedFilters || {};
    return Object.keys(DEFAULT_FILTER_FORM_VALUES).reduce((acc, key) => {
      acc[key as keyof FilterFormData] =
        safeStoredFilters[key as keyof FilterFormData] ??
        DEFAULT_FILTER_FORM_VALUES[key as keyof FilterFormData];
      return acc;
    }, {} as FilterFormData);
  }, [storedFilters]);

  useEffect(() => {
    syncSearchParamsToFilters(search, setPageFilters, PAGE_KEY, storedFilters, {
      ...DEFAULT_FILTER_FORM_VALUES,
      ...DEFAULT_TABLE_VALUES
    });
  }, [search]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    syncFiltersToSearchParams(storedFilters, params, navigate);
  }, [storedFilters]);

  const { data: hostidsData } = useQuery({
    queryKey: ['hostids', {}],
    queryFn: () => ApiService.AnyRequest(HostMethods.hostGet, { output: 'hostid' }),
    select: (response) => {
      if (Array.isArray(response)) {
        return response.map((item) => get(item, 'hostid'));
      }
      return [];
    }
  });

  const defaultFilters = useMemo(
    () => ({
      output: ['name', 'value_type', 'lastclock', 'lastvalue', 'prevvalue', 'error'],
      selectHosts: ['name', 'hostid'],
      selectTags: 'extend',
      selectInheritedTags: 'extend',

      groupids: !isEmpty(get(FILTER_FIELDS, 'groupids'))
        ? get(FILTER_FIELDS, 'groupids')
        : undefined,

      hostids: !isEmpty(get(FILTER_FIELDS, 'hostids'))
        ? get(FILTER_FIELDS, 'hostids')
        : hostidsData,

      tags:
        get(FILTER_FIELDS, 'tags') &&
        get(FILTER_FIELDS, 'tags').filter(
          (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
        ).length > 0
          ? get(FILTER_FIELDS, 'tags').filter(
              (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
            )
          : null,

      evaltype: get(FILTER_FIELDS, 'evaltype') || undefined,
      search: {
        name: get(FILTER_FIELDS, 'name') || undefined
      },
      page: get(storedFilters, 'page', DEFAULT_TABLE_VALUES.page),
      limit: get(storedFilters, 'limit', DEFAULT_TABLE_VALUES.limit),
      sortfield: get(storedFilters, 'sortfield', DEFAULT_TABLE_VALUES.sortfield),
      sortorder: get(storedFilters, 'sortorder', DEFAULT_TABLE_VALUES.sortorder)
    }),
    [FILTER_FIELDS, storedFilters, hostidsData]
  );

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery(
    ['latest-data', { defaultFilters, hostids: hostidsData }],
    () => ApiService.AnyRequest(ItemMethods.itemGetWithPagination, defaultFilters),
    {
      select: (response) => {
        return {
          data: get(response, 'data', {}),
          pagination: get(response, 'pagination', {})
        };
      },
      enabled: !!!isEmpty(hostidsData) && !!storedFilters
    }
  );

  const methods = useForm<FilterFormData>({
    defaultValues: DEFAULT_FILTER_FORM_VALUES as Partial<FilterFormData>
  });

  const { reset } = methods;

  useEffect(() => {
    reset(FILTER_FIELDS);
  }, [FILTER_FIELDS]);

  const DATA_COLUMNS = useLatestDataColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 1);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Latest data', { ns: 'common' })}</CustomTitle>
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
            rowKey={'itemid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading}
            pagination={{
              current: defaultFilters.page,
              pageSize: defaultFilters.limit,
              total: TOTAL_COUNT
            }}
          />
          <FormProvider {...methods}>
            <CustomFilterDrawer
              open={filterOpen}
              onClose={() => setFilterOpen(false)}
              DEFAULT_FILTER_FORM_VALUES={DEFAULT_FILTER_FORM_VALUES}
              loading={isLoading}
              disabled={isLoading || isRefetching}
              width={600}>
              <FilterForm />
            </CustomFilterDrawer>
          </FormProvider>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default LatestDataPage;
