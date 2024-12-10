import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Row, Typography } from 'antd';
import ApiService from 'api/ApiService';
import { WebScenariosMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import BackButton from 'components/molecules/back-button/BackButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import dayjs from 'dayjs';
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

const PAGE_KEY = 'MONITORING_WEB_SCENARIO_DETAIL';

const WebScenarioDetailPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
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

  const { data: itemData = {}, isLoading: isLoadingItemData } = useQuery(
    ['item-data', id],
    () =>
      ApiService.AnyRequest(WebScenariosMethods.httpTestGet, {
        output: 'extend',
        selectSteps: 'extend',
        httptestids: id
      }),
    {
      select: (response) => response[0] || {},
      enabled: !!id
    }
  );

  const defaultFilters = {
    output: 'extend',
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
    })
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery(
    ['history-data', defaultFilters],
    () => ApiService.AnyRequest('history.get_with_pagination', defaultFilters),
    {
      select: (response) => {
        return {
          data: get(response, 'data', {}),
          pagination: get(response, 'pagination', {})
        };
      },
      enabled: !!itemData && !!storedFilters
    }
  );

  const BREADCRUMB_ITEMS = useMemo(
    () => [
      {
        title: (
          <>
            <RiDashboard3Fill />
            <span>
              {renderItemWithLoading(t('Monitoring', { ns: 'common' }), isLoadingItemData)}
            </span>
          </>
        )
      },
      {
        title: renderItemWithLoading(
          <NavLink to={'/monitoring/hosts/web-scenarios'}>
            {t('Web scenarios', { ns: 'common' })}
          </NavLink>,
          isLoadingItemData
        )
      },
      {
        title: renderItemWithLoading(<>{get(itemData, 'name', '')}</>, isLoadingItemData)
      }
    ],
    [itemData, isLoadingItemData]
  );

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Step', { ns: 'configuration' }),
        dataIndex: 'name',
        render: (value: string) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Speed', { ns: 'configuration' }),
        dataIndex: 'timeout',
        render: (value: string) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Response time', { ns: 'configuration' }),
        dataIndex: 'timeout',
        render: (value: string) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      },
      {
        title: t('Response code', { ns: 'configuration' }),
        dataIndex: 'status_codes',
        render: (value: string) => {
          return <Typography.Text>{value}</Typography.Text>;
        }
      }
      // {
      //   title: t('Status', { ns: 'configuration' }),
      //   dataIndex: 'check_status',
      //   render: (value) => {
      //     switch (value) {
      //       case 'ok':
      //         return (
      //           <Typography.Text type="success">{t('OK', { ns: 'configuration' })}</Typography.Text>
      //         );
      //       case '1':
      //         return (
      //           <Typography.Text type="danger">
      //             {t('Disabled', { ns: 'configuration' })}
      //           </Typography.Text>
      //         );
      //     }
      //   }
      // },
    ],
    [itemData]
  );

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>
              {t('Details of web scenario')}: {get(itemData, 'name')}
            </CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                value={[
                  Number(get(storedFilters, 'time_from', null)),
                  Number(get(storedFilters, 'time_till', null))
                ]}
                timeInterval={String(get(storedFilters, 'time_interval'))}
              />
              <BackButton />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          {JSON.stringify(itemData)}

          {/* <CustomDataTable
            rowKey={'httpstepid'}
            columns={DATA_COLUMNS}
            dataSource={get(itemData, 'steps', [])}
            loading={isLoading || isRefetching}
          /> */}
        </Col>
      </Row>
    </StyledPage>
  );
};

export default WebScenarioDetailPage;
