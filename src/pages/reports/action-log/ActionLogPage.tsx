import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import dayjs, { Dayjs } from 'dayjs';
import { get, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useLocation, useSearchParams } from 'react-router-dom';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import config from 'utils/config';
import { getUnixTimeFromInterval, paramsStrToObj } from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useActionLogColumns } from './useActionLogColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  userid?: string;
  action?: string;
  resourcetype?: string;
  resourceid?: string;
  recordsetid?: string;
  time_from?: string;
  time_till?: string;
};

const ActionLogPage = () => {
  const { t } = useTranslation();
  const {
    settings: { period_default }
  } = useSettingsStore();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    resourceid: searchParams.get('resourceid') || '',
    recordsetid: searchParams.get('recordsetid') || '',

    action: searchParams.get('action') ? JSON.parse(String(searchParams.get('action'))) : null,
    userid: searchParams.get('userid') ? JSON.parse(String(searchParams.get('userid'))) : null,

    time_from: searchParams.get('time_from')
      ? String(searchParams.get('time_from'))
      : String(getUnixTimeFromInterval(period_default)),
    time_till: searchParams.get('time_till')
      ? String(searchParams.get('time_till'))
      : String(dayjs().unix())
  };

  const defaultFilters = {
    output: 'extend',

    // filters
    ...(get(filterFields, 'time_from') && {
      time_from: isEmpty(get(filterFields, 'time_from'))
        ? null
        : Number(get(filterFields, 'time_from'))
    }),
    ...(get(filterFields, 'time_till') && {
      time_till: isEmpty(get(filterFields, 'time_till'))
        ? null
        : Number(get(filterFields, 'time_till'))
    }),

    filter: {
      ...(get(filterFields, 'resourceid') && {
        resourceid: isEmpty(get(filterFields, 'resourceid'))
          ? null
          : Number(get(filterFields, 'resourceid'))
      }),
      ...(get(filterFields, 'recordsetid') && {
        recordsetid: isEmpty(get(filterFields, 'recordsetid'))
          ? null
          : Number(get(filterFields, 'recordsetid'))
      }),
      ...(get(filterFields, 'userid') && {
        userid: isEmpty(get(filterFields, 'userid')) ? null : get(filterFields, 'userid')
      }),
      ...(get(filterFields, 'action') && {
        action: isEmpty(get(filterFields, 'action')) ? null : get(filterFields, 'action')
      })
    },

    // pagination
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : config.DEFAULT_PAGE_SIZE
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['audit-log', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest('action.log_with_pagination', defaultFilters),
    select: (response) => {
      return {
        data: get(response, 'data.alerts', {}),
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

  const DATA_COLUMNS = useActionLogColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const handleDateChange = (
    dates: [Dayjs | null, Dayjs | null] | null,
    dateStrings: [string, string]
  ) => {
    if (dates && !isEmpty(dates)) {
      if (dates[0]) {
        searchParams.set('time_from', dates[0].toString());
      }
      if (dates[1]) {
        searchParams.set('time_till', dates[1].toString());
      }
    }
    setSearchParams(searchParams);
  };

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Action log', { ns: 'reports' })}</CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                defaultValue={[
                  get(filterFields, 'time_from')
                    ? dayjs.unix(Number(get(filterFields, 'time_from')))
                    : null,
                  get(filterFields, 'time_till')
                    ? dayjs.unix(Number(get(filterFields, 'time_till')))
                    : null
                ]}
                onChange={handleDateChange}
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

export default ActionLogPage;
