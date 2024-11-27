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
import ImportHosts from './_components/ImportHosts';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import useFooterElements from './useFooterElements';
import { useHostsColumns } from './useHostsColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  severities: string[] | null;
  groupids: string[] | null;
  templateids: string[] | null;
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

  const DEFAULT_FILTER_FORM_VALUES = {
    name: '',
    ip: '',
    dns: '',
    port: '',
    status: '-1',
    type: '',
    severities: [],
    groupids: [],
    templateids: [],
    evaltype: '0',
    tags: [{ tag: '', value: '', operator: '0' }]
  };

  const DEFAULT_TABLE_VALUES = {
    page: 1,
    limit: config.DEFAULT_PAGE_SIZE,
    sortfield: ['host'],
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
    ...(get(FILTER_FIELDS, 'severities') && {
      severities: isEmpty(get(FILTER_FIELDS, 'severities'))
        ? null
        : get(FILTER_FIELDS, 'severities')
    }),
    ...(get(FILTER_FIELDS, 'groupids') && {
      groupids: isEmpty(get(FILTER_FIELDS, 'groupids')) ? null : get(FILTER_FIELDS, 'groupids')
    }),
    ...(get(FILTER_FIELDS, 'templateids') && {
      templateids: isEmpty(get(FILTER_FIELDS, 'templateids'))
        ? null
        : get(FILTER_FIELDS, 'templateids')
    }),

    ...(get(FILTER_FIELDS, 'tags') && {
      tags:
        get(FILTER_FIELDS, 'tags').filter(
          (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
        ).length > 0 // tag yoki value bo'sh bo'lmasligi kerak // faqat bo'sh emas elementlar qolsa
          ? get(FILTER_FIELDS, 'tags').filter(
              (tag: { tag: string; value: string }) => tag.tag !== '' || tag.value !== ''
            ) // filtrlash
          : null // agar bo'sh bo'lsa, null o'rnatiladi
    }),

    ...(get(FILTER_FIELDS, 'evaltype') && {
      evaltype: get(FILTER_FIELDS, 'evaltype')
    }),

    search: {
      ...(get(FILTER_FIELDS, 'name') && {
        name: get(FILTER_FIELDS, 'name')
      }),
      ...(get(FILTER_FIELDS, 'ip') && {
        ip: get(FILTER_FIELDS, 'ip')
      }),
      ...(get(FILTER_FIELDS, 'dns') && {
        dns: get(FILTER_FIELDS, 'dns')
      })
    },

    filter: {
      ...(get(FILTER_FIELDS, 'port') && {
        port: get(FILTER_FIELDS, 'port')
      }),
      ...(get(FILTER_FIELDS, 'status') &&
        get(FILTER_FIELDS, 'status') != '-1' && {
          status: get(FILTER_FIELDS, 'status')
        }),
      ...(get(FILTER_FIELDS, 'type') && {
        type: get(FILTER_FIELDS, 'type')
      })
    },

    page: get(storedFilters, 'page', DEFAULT_TABLE_VALUES.page),
    limit: get(storedFilters, 'limit', DEFAULT_TABLE_VALUES.limit),

    sortfield: get(storedFilters, 'sortfield', DEFAULT_TABLE_VALUES.sortfield),
    sortorder: get(storedFilters, 'sortorder', DEFAULT_TABLE_VALUES.sortorder)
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

  const methods = useForm<FilterFormData>({
    defaultValues: DEFAULT_FILTER_FORM_VALUES as Partial<FilterFormData>
  });

  const { reset } = methods;

  useEffect(() => {
    reset(FILTER_FIELDS);
  }, [FILTER_FIELDS]);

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
          <FormProvider {...methods}>
            <CustomFilterDrawer
              open={filterOpen}
              onClose={() => setFilterOpen(false)}
              loading={isLoading}
              disabled={isLoading || isRefetching}
              DEFAULT_FILTER_FORM_VALUES={DEFAULT_FILTER_FORM_VALUES}
              width={600}>
              <FilterForm />
            </CustomFilterDrawer>
          </FormProvider>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default HostsPage;
