import { RiDashboard3Fill, RiLineChartFill, RiPieChartLine } from '@remixicon/react';
import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import ChartCardWrapper from 'components/molecules/chart-card-wrapper/ChartCardWrapper';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import SiemGraph from 'components/siem-graphs/SiemGraph';
import dayjs from 'dayjs';
import useGraphData from 'hooks/api/useGraphData';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import useFilterStore from 'store/useFilterStore';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import {
  getUnixTimeFromInterval,
  syncFiltersToSearchParams,
  syncSearchParamsToFilters
} from 'utils/helper';
import { renderItemWithLoading } from 'utils/helper-return-tsx';

const StyledPage = styled.div``;

const PAGE_KEY = 'MONITORING_HOST_GRAPHS';

const HostGraphsPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();

  const {
    settings: { period_default }
  } = useSettingsStore();

  const [searchParams, setSearchParams] = useSearchParams();
  const { search } = useLocation();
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

  const RANGE_DATE = {
    time_from: isEmpty(get(storedFilters, 'time_from'))
      ? ''
      : Number(get(storedFilters, 'time_from')),
    time_till: isEmpty(get(storedFilters, 'time_till'))
      ? ''
      : Number(get(storedFilters, 'time_till'))
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery(
    ['host-item', id],
    () =>
      ApiService.AnyRequest(HostMethods.hostGet, {
        output: 'extend',
        selectGraphs: 'extend',
        hostids: id
      }),
    {
      select: (response) => {
        return get(response, '[0]', {});
      },
      enabled: !!id
    }
  );

  const BREADCRUMB_ITEMS = useMemo(
    () => [
      {
        title: (
          <>
            <RiDashboard3Fill />
            <span>{renderItemWithLoading(t('Monitoring', { ns: 'common' }), isLoading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/monitoring/hosts'}>{t('Hosts', { ns: 'common' })}</NavLink>,
          isLoading
        )
      },
      {
        title: (
          <>
            <span>{renderItemWithLoading(t('Graphs', { ns: 'common' }), isLoading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(<>{get(data, 'name', '')}</>, isLoading)
      }
    ],
    [data, isLoading]
  );

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>
              {t('Graphs', { ns: 'monitoring' })} ({get(data, 'name')})
            </CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                value={[
                  Number(get(storedFilters, 'time_from', null)),
                  Number(get(storedFilters, 'time_till', null))
                ]}
                timeInterval={String(get(storedFilters, 'time_interval'))}
              />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <Row gutter={[20, 20]}>
            {get(data, 'graphs', [])
              .slice()
              .reverse()
              .map((item, index) => (
                <Col span={12} key={index}>
                  <HostGraphItem graphData={item} rangeDate={RANGE_DATE} />
                </Col>
              ))}
          </Row>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default HostGraphsPage;

const HostGraphItem = ({
  graphData,
  rangeDate
}: {
  graphData: any;
  rangeDate: { time_from: string; time_till: string };
}) => {
  const graphid = get(graphData, 'graphid');
  const graphtype = get(graphData, 'graphtype');
  const rf_rate = 60;

  const { data, isLoading } = useGraphData(graphid, rf_rate, rangeDate);

  return (
    <ChartCardWrapper
      title={get(graphData, 'name')}
      loading={isLoading}
      icon={
        graphtype === '2' ? (
          <RiPieChartLine className="icon" />
        ) : (
          <RiLineChartFill className="icon" />
        )
      }>
      <SiemGraph data={data} isLoading={isLoading} gridHeight={350} />
    </ChartCardWrapper>
  );
};
