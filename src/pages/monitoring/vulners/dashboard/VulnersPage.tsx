import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Row } from 'antd';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import dayjs from 'dayjs';
import { get, isEmpty } from 'lodash';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import useFilterStore from 'store/useFilterStore';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import {
  getUnixTimeFromInterval,
  syncFiltersToSearchParams,
  syncSearchParamsToFilters
} from 'utils/helper';
import HostCVEBySeverity from './_components/HostCVEbySeverity';
import HostProtocols from './_components/HostProtocols';
import HostServices from './_components/HostServices';
import HostServicesState from './_components/HostServicesState';
import HostStatus from './_components/HostStatus';
import OsFamilies from './_components/OsFamilies';
import VulnerCounts from './_components/vulner-counts/VulnerCounts';
import useHostCharts from './hooks/useHostCharts';
import { HostTopology } from './_components/HostTopology';
import RecentReports from './_components/recent-reports/RecentReports';
import VulnerabilityReport from './_components/VulneralibityReport';
import HostMonitoring from './_components/HostMonitoring';
import VulnerProgress from './_components/vulner-progress/VulnersProgress';

const PAGE_KEY = 'MONITORING_VULNERS_DASHBOARD';

const StyledPage = styled.div``;

const VulnersPage = () => {
  const { t } = useTranslation();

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

  const BREADCRUMB_ITEMS = [
    {
      title: (
        <>
          <RiDashboard3Fill />
          <span>{t('Monitoring')}</span>
        </>
      )
    },
    {
      title: <>{t('Vulners')}</>
    },
    {
      title: <>{t('Dashboard')}</>
    }
  ];

  const { data, isLoading } = useHostCharts();

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Vulners', { ns: 'monitoring' })}</CustomTitle>
            <CustomDateRangePicker
              value={[
                Number(get(storedFilters, 'time_from', null)),
                Number(get(storedFilters, 'time_till', null))
              ]}
              timeInterval={String(get(storedFilters, 'time_interval'))}
            />
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <Row gutter={[16, 16]}>
            {/* <Col span={24}>
              <HostTopology />
            </Col> */}
            {/* <Col span={24}>
              <RecentReports rangeFields={RANGE_DATE} />
            </Col>
            <Col span={18}>
              <VulnerabilityReport rangeFields={RANGE_DATE} />
            </Col>
            <Col span={6}>
              <VulnerProgress rangeFields={RANGE_DATE} />
            </Col>
            <Col span={18}>
              <HostMonitoring rangeFields={RANGE_DATE} />
            </Col> */}
            <Col span={24}>
              <VulnerCounts rangeFields={RANGE_DATE} />
            </Col>
            <Col span={12}>
              <OsFamilies rangeFields={RANGE_DATE} />
            </Col>
            <Col span={12}>
              <HostCVEBySeverity rangeFields={RANGE_DATE} />
            </Col>
            <Col span={12}>
              <HostStatus data={get(data, 'host_status', {})} isLoading={isLoading} />
            </Col>
            <Col span={12}>
              <HostProtocols data={get(data, 'protocols', [])} isLoading={isLoading} />
            </Col>
            <Col span={12}>
              <HostServices data={get(data, 'services', [])} isLoading={isLoading} />
            </Col>
            <Col span={12}>
              <HostServicesState data={get(data, 'services_state', [])} isLoading={isLoading} />
            </Col>
          </Row>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default VulnersPage;
