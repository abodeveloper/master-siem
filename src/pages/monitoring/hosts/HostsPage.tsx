import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CreateButton from 'components/molecules/create-button/CreateButton';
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
import ImportHosts from './_components/ImportHosts';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import useFooterElements from './useFooterElements';
import { useHostsColumns } from './useHostsColumns';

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
  evaltype: string;
  tags: { tag: string; value: string; operator: string }[];
};

const PAGE_KEY = 'MONITORING_HOSTS';

const HostsPage = () => {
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
    ip: searchParams.get('ip') || '',
    dns: searchParams.get('dns') || '',
    port: searchParams.get('port') || '',
    type: searchParams.get('type') || null,
    status: searchParams.get('status') ? searchParams.get('status') : '-1',
    severities: searchParams.get('severities')
      ? JSON.parse(String(searchParams.get('severities')))
      : null,
    groupids: searchParams.get('groupids')
      ? JSON.parse(String(searchParams.get('groupids')))
      : null,
    templateids: searchParams.get('templateids')
      ? JSON.parse(String(searchParams.get('templateids')))
      : null,

    evaltype: searchParams.get('evaltype') || '0',
    tags: searchParams.get('tags')
      ? JSON.parse(String(searchParams.get('tags')))
      : [{ tag: '', value: '', operator: '0' }]
  };

  const defaultFilters = {
    output: 'extend',
    selectInterfaces: 'extend',
    selectTags: 'extend',
    selectInheritedTags: 'extend',
    selectItems: 'extend',
    selectGraphs: 'extend',
    selectDashboards: 'extend',
    selectTriggers: 'extend',
    selectHttpTests: 'extend',

    //filters
    ...(get(filterFields, 'severities') && {
      severities: isEmpty(get(filterFields, 'severities')) ? null : get(filterFields, 'severities')
    }),
    ...(get(filterFields, 'groupids') && {
      groupids: isEmpty(get(filterFields, 'groupids')) ? null : get(filterFields, 'groupids')
    }),
    ...(get(filterFields, 'templateids') && {
      templateids: isEmpty(get(filterFields, 'templateids'))
        ? null
        : get(filterFields, 'templateids')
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

    search: {
      ...(get(filterFields, 'name') && {
        name: get(filterFields, 'name')
      }),
      ...(get(filterFields, 'ip') && {
        ip: get(filterFields, 'ip')
      }),
      ...(get(filterFields, 'dns') && {
        dns: get(filterFields, 'dns')
      })
    },

    filter: {
      ...(get(filterFields, 'port') && {
        port: get(filterFields, 'port')
      }),
      ...(get(filterFields, 'status') &&
        get(filterFields, 'status') != -1 && {
          status: get(filterFields, 'status')
        }),
      ...(get(filterFields, 'type') && {
        type: get(filterFields, 'type')
      })
    },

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
    queryKey: ['hosts', defaultFilters],
    queryFn: () => ApiService.AnyRequest(HostMethods.hostGetWithPagination, defaultFilters),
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

  const DATA_COLUMNS = useHostsColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const footerElements = useFooterElements(selectedRowKeys, setSelectedRowKeys, refetch);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Hosts', { ns: 'monitoring' })}</CustomTitle>
            <Flex gap="middle">
              <FilterButton onClick={() => setFilterOpen(true)} />
              <ImportHosts refetch={refetch} />
              <CreateButton label={t('Create host', { ns: 'monitoring' })} />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'hostid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading || isRefetching}
            pagination={{
              current: defaultFilters.page,
              pageSize: defaultFilters.limit,
              total: TOTAL_COUNT
            }}
            footerElements={footerElements}
            setSelectedRowKeys={setSelectedRowKeys}
            selectedRowKeys={selectedRowKeys}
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

export default HostsPage;
