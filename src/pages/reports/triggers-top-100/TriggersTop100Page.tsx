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
import {
  getUnixTimeFromInterval,
  syncFiltersToSearchParams,
  syncSearchParamsToFilters
} from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useTriggersColumns } from './useTriggersColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  severities?: string[] | null;
  groupids?: string[] | null;
  hostids?: string[] | null;
};

const PAGE_KEY = 'REPORTS_TRIGGERS_TOP_100';

const TriggersTop100Page = () => {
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
    severities: [],
    groupids: [],
    hostids: []
  };

  const DEFAULT_FILTER_TIME_VALUES = {
    time_interval: period_default,
    time_from: String(getUnixTimeFromInterval(period_default)),
    time_till: String(dayjs().unix())
  };

  const DEFAULT_TABLE_VALUES = {
    // page: 1,
    // limit: config.DEFAULT_PAGE_SIZE,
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
    output: 'extend',

    //filters

    filter: {
      ...(get(storedFilters, 'time_from') && {
        from: isEmpty(get(storedFilters, 'time_from'))
          ? null
          : Number(get(storedFilters, 'time_from'))
      }),
      ...(get(storedFilters, 'time_till') && {
        to: isEmpty(get(storedFilters, 'time_till'))
          ? null
          : Number(get(storedFilters, 'time_till'))
      }),

      ...(!isEmpty(get(FILTER_FIELDS, 'severities')) && {
        severities: get(FILTER_FIELDS, 'severities')
      }),
      ...(!isEmpty(get(FILTER_FIELDS, 'groupids')) && {
        groupids: get(FILTER_FIELDS, 'groupids')
      }),
      ...(!isEmpty(get(FILTER_FIELDS, 'hostids')) && {
        hostids: get(FILTER_FIELDS, 'hostids')
      })
    }
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['triggers-top-100', defaultFilters],
    queryFn: () => ApiService.AnyRequest('trigger.top100', defaultFilters)
  });

  const methods = useForm<FilterFormData>({
    defaultValues: DEFAULT_FILTER_FORM_VALUES as Partial<FilterFormData>
  });

  const { reset } = methods;

  useEffect(() => {
    reset(FILTER_FIELDS);
  }, [FILTER_FIELDS]);

  const DATA_COLUMNS = useTriggersColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Triggers top 100', { ns: 'reports' })}</CustomTitle>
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
            rowKey={'triggerid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'triggers', [])}
            loading={isLoading || isRefetching}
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

export default TriggersTop100Page;
