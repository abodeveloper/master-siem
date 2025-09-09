import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import dayjs from 'dayjs';
import { get, isEmpty } from 'lodash';
import { useEffect } from 'react';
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
import RiskHeatReport from './_components/RiskHeatReport';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';
import { useRiskHeatColumns } from './useRiskHeatColumns';

const StyledPage = styled.div``;

const PAGE_KEY = 'REPORTS_RISK_HEAT';

const RiskHeatPage = () => {
  const { t } = useTranslation();
  const {
    settings: { period_default }
  } = useSettingsStore();

  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { getFilters, setPageFilters } = useFilterStore();
  const storedFilters = getFilters(PAGE_KEY);

  const DEFAULT_FILTER_TIME_VALUES = {
    time_interval: period_default,
    time_from: String(getUnixTimeFromInterval(period_default)),
    time_till: String(dayjs().unix())
  };

  useEffect(() => {
    syncSearchParamsToFilters(search, setPageFilters, PAGE_KEY, storedFilters, {
      ...DEFAULT_FILTER_TIME_VALUES
    });
  }, [search]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams);
    syncFiltersToSearchParams(storedFilters, params, navigate);
  }, [storedFilters]);

  const defaultFilters = {
    output: 'extend',
    has_problem: true,
    limit: 10,

    // filters
    ...(get(storedFilters, 'time_from') && {
      timestamp_from: isEmpty(get(storedFilters, 'time_from'))
        ? null
        : Number(get(storedFilters, 'time_from'))
    }),
    ...(get(storedFilters, 'time_till') && {
      timestamp_till: isEmpty(get(storedFilters, 'time_till'))
        ? null
        : Number(get(storedFilters, 'time_till'))
    })
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery({
    queryKey: ['top-risk-hosts', defaultFilters],
    queryFn: () => ApiService.AnyRequest('chart.risk_heat_map', defaultFilters)
  });

  const DATA_COLUMNS = useRiskHeatColumns({ defaultFilters });
  const BREADCRUMB_ITEMS = useListBreadcrumbItems();

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Risk Heat')}</CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                value={[
                  Number(get(storedFilters, 'time_from', null)),
                  Number(get(storedFilters, 'time_till', null))
                ]}
                timeInterval={String(get(storedFilters, 'time_interval'))}
              />
              {/* <RiskHeatReport DATA_COLUMNS={DATA_COLUMNS} defaultFilters={defaultFilters} /> */}
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <CustomDataTable
            rowKey={'id'}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading || isRefetching}
            pagination={false}
          />
        </Col>
      </Row>
    </StyledPage>
  );
};

export default RiskHeatPage;
