import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import { ProblemMethods } from 'api/Methods';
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
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import useFilterStore from 'store/useFilterStore';
import styled from 'styled-components';
import config from 'utils/config';
import { syncFiltersToSearchParams, syncSearchParamsToFilters } from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useProblemsColumns } from './useProblemsColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  severities: string[];
  groupids: string[];
  hostids: string[];
  recent: boolean;
  name: string;
  evaltype: string;
  tags: { tag: string; value: string; operator: string }[];
};

const PAGE_KEY = 'MONITORING_PROBLEMS';

const ProblemsPage = () => {
  const { t } = useTranslation();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { getFilters, setPageFilters } = useFilterStore();
  const storedFilters = getFilters(PAGE_KEY);

  useEffect(() => {
    syncSearchParamsToFilters(search, setPageFilters, PAGE_KEY);
  }, [search]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    syncFiltersToSearchParams(storedFilters, params, navigate);
  }, [storedFilters]);

  const filterFields = {
    name: searchParams.get('name') || '',
    recent: searchParams.get('recent') || false,
    severities: searchParams.get('severities')
      ? JSON.parse(String(searchParams.get('severities')))
      : null,
    groupids: searchParams.get('groupids')
      ? JSON.parse(String(searchParams.get('groupids')))
      : null,
    hostids: searchParams.get('hostids') ? JSON.parse(String(searchParams.get('hostids'))) : null,

    evaltype: searchParams.get('evaltype') || '0',
    tags: searchParams.get('tags')
      ? JSON.parse(String(searchParams.get('tags')))
      : [{ tag: '', value: '', operator: '0' }]
  };

  const defaultFilters = {
    output: 'extend',
    selectHosts: 'extend',
    selectTags: 'extend',
    selectTriggers: 'extend',
    selectInheritedTags: 'extend',

    ...(get(filterFields, 'recent') && {
      recent: get(filterFields, 'recent')
    }),
    ...(get(filterFields, 'severities') && {
      severities: isEmpty(get(filterFields, 'severities')) ? null : get(filterFields, 'severities')
    }),
    ...(get(filterFields, 'groupids') && {
      groupids: isEmpty(get(filterFields, 'groupids')) ? null : get(filterFields, 'groupids')
    }),
    ...(get(filterFields, 'hostids') && {
      hostids: isEmpty(get(filterFields, 'hostids')) ? null : get(filterFields, 'hostids')
    }),

    ...(get(filterFields, 'tags') && {
      tags:
        get(filterFields, 'tags').filter(
          (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
        ).length > 0 // tag yoki value bo'sh bo'lmasligi kerak // faqat bo'sh emas elementlar qolsa
          ? get(filterFields, 'tags').filter(
              (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
            ) // filtrlash
          : null // agar bo'sh bo'lsa, null o'rnatiladi
    }),

    ...(get(filterFields, 'evaltype') && {
      evaltype: get(filterFields, 'evaltype')
    }),

    filter: {
      value: 1
    },

    search: {
      ...(get(filterFields, 'name') && {
        name: get(filterFields, 'name')
      })
    },

    //pagination
    page: searchParams.get('page') ? searchParams.get('page') : 1,
    limit: searchParams.get('limit') ? searchParams.get('limit') : config.DEFAULT_PAGE_SIZE,

    // sort
    sortfield: searchParams.get('sortfield')
      ? JSON.parse(String(searchParams.get('sortfield')))
      : ['clock'],
    sortorder: searchParams.get('sortorder')
      ? JSON.parse(String(searchParams.get('sortorder')))
      : ['DESC']
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['problems', defaultFilters],
    queryFn: () => ApiService.AnyRequest(ProblemMethods.problemGetWithPagination, defaultFilters),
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

  const { handleSubmit, reset, watch } = methods;

  useEffect(() => {
    reset(filterFields);
  }, [search]);

  const onReset = () => {
    setSearchParams((params) => {
      const preservedParams = new URLSearchParams();
      preservedParams.set('page', '1');
      preservedParams.set('limit', params.get('limit') || String(config.DEFAULT_PAGE_SIZE));
      return preservedParams;
    });
    reset();
  };

  const onSubmit = async (values: FilterFormData): Promise<void> => {
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null && value !== '') {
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

  const DATA_COLUMNS = useProblemsColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 1);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Problems', { ns: 'monitoring' })}</CustomTitle>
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
            rowKey={'eventid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading}
            pagination={{
              current: defaultFilters.page,
              pageSize: defaultFilters.limit,
              total: TOTAL_COUNT
            }}
          />
          <CustomFilterDrawer
            open={filterOpen}
            onClose={() => setFilterOpen(false)}
            onFinish={handleSubmit(onSubmit)}
            onReset={onReset}
            loading={isLoading}
            disabled={isLoading || isRefetching}
            width={600}>
            <FormProvider {...methods}>
              <FilterForm />
            </FormProvider>
          </CustomFilterDrawer>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default ProblemsPage;
