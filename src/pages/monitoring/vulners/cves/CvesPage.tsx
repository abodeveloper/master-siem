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
import CveReport from './_components/CveReport';
import FilterForm from './_components/FilterForm';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useCveColumns } from './useCveColumns';

const StyledPage = styled.div``;

type FilterFormData = {
  level?: string;
  port?: string;
  hostname?: string;
  host_ip?: string;
  date_from?: string;
  date_to?: string;
};

const CvesPage = () => {
  const { t } = useTranslation();
  const {
    settings: { period_default }
  } = useSettingsStore();
  const [filterOpen, setFilterOpen] = useState(false);
  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const filterFields = {
    level: searchParams.get('level') || '',
    port: searchParams.get('port') || '',
    hostname: searchParams.get('hostname') || '',
    host_ip: searchParams.get('host_ip') || '',

    date_from: searchParams.get('date_from')
      ? String(searchParams.get('date_from'))
      : String(getUnixTimeFromInterval(period_default)),
    date_to: searchParams.get('date_to')
      ? String(searchParams.get('date_to'))
      : String(dayjs().unix())
  };

  const defaultFilters = {
    output: 'extend',

    // filters
    ...(get(filterFields, 'date_from') && {
      date_from: isEmpty(get(filterFields, 'date_from'))
        ? null
        : dayjs.unix(Number(get(filterFields, 'date_from'))).format('YYYY-MM-DD')
    }),
    ...(get(filterFields, 'date_to') && {
      date_to: isEmpty(get(filterFields, 'date_to'))
        ? null
        : dayjs.unix(Number(get(filterFields, 'date_to'))).format('YYYY-MM-DD')
    }),

    ...(get(filterFields, 'level') && {
      level: get(filterFields, 'level')
    }),

    ...(get(filterFields, 'port') && {
      port: get(filterFields, 'port')
    }),

    ...(get(filterFields, 'hostname') && {
      hostname: get(filterFields, 'hostname')
    }),

    ...(get(filterFields, 'host_ip') && {
      host_ip: get(filterFields, 'host_ip')
    }),

    // pagination
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : config.DEFAULT_PAGE_SIZE
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['nmap-cvss-details', paramsStrToObj(search)],
    queryFn: () => ApiService.AnyRequest('nmap.cvss_details_with_pagination', defaultFilters),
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

  const DATA_COLUMNS = useCveColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const handleDateChange = (
    dates: [Dayjs | null, Dayjs | null] | null,
    dateStrings: [string, string]
  ) => {
    if (dates && !isEmpty(dates)) {
      if (dates[0]) {
        searchParams.set('date_from', dates[0].toString());
      }
      if (dates[1]) {
        searchParams.set('date_till', dates[1].toString());
      }
    }
    setSearchParams(searchParams);
  };

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>
              {t('Common Vulnerabilities and Exposures (CVES)', { ns: 'monitoring' })}
            </CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                showTime={false}
                defaultValue={[
                  get(filterFields, 'date_from')
                    ? dayjs.unix(Number(get(filterFields, 'date_from')))
                    : null,
                  get(filterFields, 'date_to')
                    ? dayjs.unix(Number(get(filterFields, 'date_to')))
                    : null
                ]}
                onChange={handleDateChange}
              />
              <CveReport DATA_COLUMNS={DATA_COLUMNS} defaultFilters={defaultFilters} />
              <FilterButton onClick={() => setFilterOpen(true)} />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomDataTable
            rowKey={'id'}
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

export default CvesPage;
