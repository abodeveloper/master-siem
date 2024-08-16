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
import { getUnixTimeFromInterval, paramsStrToObj } from 'utils/helper';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useAvailabilityReportColumns, useTriggersColumns } from './useTriggersColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  severities?: string[];
  groupids?: string[];
  hostids?: string[];
  from?: string;
  to?: string;
};

const TriggersTop100Page = () => {
  const { t } = useTranslation();
  const {
    settings: { period_default }
  } = useSettingsStore();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    severities: searchParams.get('severities')
      ? JSON.parse(String(searchParams.get('severities')))
      : null,
    groupids: searchParams.get('groupids')
      ? JSON.parse(String(searchParams.get('groupids')))
      : null,
    hostids: searchParams.get('hostids') ? JSON.parse(String(searchParams.get('hostids'))) : null,
    from: searchParams.get('from')
      ? String(searchParams.get('from'))
      : String(getUnixTimeFromInterval(period_default)),
    to: searchParams.get('to') ? String(searchParams.get('to')) : String(dayjs().unix())
  };

  const defaultFilters = {
    output: 'extend',

    //filters

    ...(get(filterFields, 'severities') && {
      severities: isEmpty(get(filterFields, 'severities')) ? null : get(filterFields, 'severities')
    }),
    ...(get(filterFields, 'groupids') && {
      groupids: isEmpty(get(filterFields, 'groupids')) ? null : get(filterFields, 'groupids')
    }),
    ...(get(filterFields, 'hostids') && {
      hostids: isEmpty(get(filterFields, 'hostids')) ? null : get(filterFields, 'hostids')
    }),

    filter: {
      ...(get(filterFields, 'from') && {
        from: isEmpty(get(filterFields, 'from'))
          ? null
          : dayjs(Number(get(filterFields, 'from'))).unix()
      }),
      ...(get(filterFields, 'to') && {
        to: isEmpty(get(filterFields, 'to')) ? null : dayjs(Number(get(filterFields, 'to'))).unix()
      })
    }
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['triggers-top-100', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest('trigger.top100', defaultFilters)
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

  const DATA_COLUMNS = useTriggersColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  const handleDateChange = (
    dates: [Dayjs | null, Dayjs | null] | null,
    dateStrings: [string, string]
  ) => {
    if (dates && !isEmpty(dates)) {
      if (dates[0]) {
        searchParams.set('from', dates[0].toString());
      }
      if (dates[1]) {
        searchParams.set('to', dates[1].toString());
      }
    }
    setSearchParams(searchParams);
  };

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Triggers top 100', { ns: 'reports' })}</CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                defaultValue={[
                  get(filterFields, 'from') ? dayjs.unix(Number(get(filterFields, 'from'))) : null,
                  get(filterFields, 'to') ? dayjs.unix(Number(get(filterFields, 'to'))) : null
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
            rowKey={'triggerid'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'triggers', [])}
            loading={isLoading || isRefetching}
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

export default TriggersTop100Page;
