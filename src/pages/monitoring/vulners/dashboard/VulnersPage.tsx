import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Row } from 'antd';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import VulnerCounts from './_components/vulner-counts/VulnerCounts';
import HostCVEBySeverity from './_components/HostCVEbySeverity';
import useSettingsStore from 'store/useSettingsStore';
import { useSearchParams } from 'react-router-dom';
import { getUnixTimeFromInterval } from 'utils/helper';
import dayjs, { Dayjs } from 'dayjs';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import { get, isEmpty } from 'lodash';
import HostStatus from './_components/HostStatus';
import useHostCharts from './hooks/useHostCharts';
import HostProtocols from './_components/HostProtocols';
import HostServices from './_components/HostServices';
import HostServicesState from './_components/HostServicesState';
import OsFamilies from './_components/OsFamilies';

const StyledPage = styled.div``;

const VulnersPage = () => {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    settings: { period_default }
  } = useSettingsStore();

  const rangeFields = {
    from: searchParams.get('from')
      ? String(searchParams.get('from'))
      : String(getUnixTimeFromInterval('1d')),
    to: searchParams.get('to') ? String(searchParams.get('to')) : String(dayjs().unix())
  };

  const BREADCRUMB_ITEMS = [
    {
      title: (
        <>
          <RiDashboard3Fill />
          <span>{t('Monitoring', { ns: 'common' })}</span>
        </>
      )
    },
    {
      title: <>{t('Vulners', { ns: 'common' })}</>
    }
  ];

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

  const { data, isLoading } = useHostCharts();

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Vulners', { ns: 'monitoring' })}</CustomTitle>
            <CustomDateRangePicker
              showTime={false}
              defaultValue={[
                get(rangeFields, 'from') ? dayjs.unix(Number(get(rangeFields, 'from'))) : null,
                get(rangeFields, 'to') ? dayjs.unix(Number(get(rangeFields, 'to'))) : null
              ]}
              onChange={handleDateChange}
            />
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <Row gutter={[16, 16]}>
            <Col span={24}>
              <VulnerCounts rangeFields={rangeFields} />
            </Col>
            <Col span={12}>
              <OsFamilies rangeFields={rangeFields} />
            </Col>
            <Col span={12}>
              <HostCVEBySeverity rangeFields={rangeFields} />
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
