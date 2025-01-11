import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import dayjs from 'dayjs';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import useFilterStore from 'store/useFilterStore';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import config from 'utils/config';
import {
  getUnixTimeFromInterval,
  syncFiltersToSearchParams,
  syncSearchParamsToFilters
} from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useAuditColumns } from './useAuditColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  userids?: string[] | null;
  action?: string | null;
  resourcetype?: string;
  resourceid?: string;
  recordsetid?: string;
};

const PAGE_KEY = 'REPORTS_AUDIT_LOG';

const AuditPage = () => {
  const { t } = useTranslation();
  const {
    settings: { period_default }
  } = useSettingsStore();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { getFilters, setPageFilters } = useFilterStore();
  const storedFilters = getFilters(PAGE_KEY);

  const DEFAULT_FILTER_FORM_VALUES = {
    userids: [],
    action: '',
    resourcetype: '',
    resourceid: '',
    recordsetid: ''
  };

  const DEFAULT_FILTER_TIME_VALUES = {
    time_interval: period_default,
    time_from: String(getUnixTimeFromInterval(period_default)),
    time_till: String(dayjs().unix())
  };

  const DEFAULT_TABLE_VALUES = {
    page: 1,
    limit: config.DEFAULT_PAGE_SIZE,
    // sortfield: ['host'],
    // sortorder: ['ASC']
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
      ...DEFAULT_FILTER_TIME_VALUES,
      ...DEFAULT_TABLE_VALUES
    });
  }, [search]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    syncFiltersToSearchParams(storedFilters, params, navigate);
  }, [storedFilters]);

  const defaultFilters = {
    output: [
      'clock',
      'username',
      'ip',
      'resourcetype',
      'resourcename',
      'resourceid',
      'userid',
      'action',
      'recordsetid',
      'details'
    ],

    // filters
    ...(get(storedFilters, 'time_from') && {
      time_from: isEmpty(get(storedFilters, 'time_from'))
        ? null
        : Number(get(storedFilters, 'time_from'))
    }),
    ...(get(storedFilters, 'time_till') && {
      time_till: isEmpty(get(storedFilters, 'time_till'))
        ? null
        : Number(get(storedFilters, 'time_till'))
    }),

    ...(!isEmpty(get(FILTER_FIELDS, 'userids')) && {
      userids: get(FILTER_FIELDS, 'userids')
    }),

    filter: {
      ...(get(FILTER_FIELDS, 'resourceid') && {
        resourceid: isEmpty(get(FILTER_FIELDS, 'resourceid'))
          ? null
          : Number(get(FILTER_FIELDS, 'resourceid'))
      }),
      ...(get(FILTER_FIELDS, 'recordsetid') && {
        recordsetid: isEmpty(get(FILTER_FIELDS, 'recordsetid'))
          ? null
          : Number(get(FILTER_FIELDS, 'recordsetid'))
      }),

      ...(get(FILTER_FIELDS, 'action') && {
        action: isEmpty(get(FILTER_FIELDS, 'action')) ? null : get(FILTER_FIELDS, 'action')
      })
    },

    page: get(storedFilters, 'page', DEFAULT_TABLE_VALUES.page),
    limit: get(storedFilters, 'limit', DEFAULT_TABLE_VALUES.limit)
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['audit-log', defaultFilters],
    queryFn: () => ApiService.AnyRequest('auditlog.get_with_pagination', defaultFilters),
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

  const DATA_COLUMNS = useAuditColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Audit log', { ns: 'reports' })}</CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                value={[
                  Number(get(storedFilters, 'time_from', null)),
                  Number(get(storedFilters, 'time_till', null))
                ]}
                timeInterval={String(get(storedFilters, 'time_interval'))}
              />
              <FilterButton onClick={() => setFilterOpen(true)} />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'auditid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading || isRefetching}
            pagination={{
              current: defaultFilters.page as number,
              pageSize: defaultFilters.limit as number,
              total: TOTAL_COUNT
            }}
          />
          <FormProvider {...methods}>
            <CustomFilterDrawer
              open={filterOpen}
              onClose={() => setFilterOpen(false)}
              loading={isLoading}
              disabled={isLoading || isRefetching}
              DEFAULT_FILTER_FORM_VALUES={DEFAULT_FILTER_FORM_VALUES}>
              <FilterForm />
            </CustomFilterDrawer>
          </FormProvider>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default AuditPage;
