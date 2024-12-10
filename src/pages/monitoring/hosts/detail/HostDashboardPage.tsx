import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Row, Tabs } from 'antd';
import ApiService from 'api/ApiService';
import { GraphMethods, HostMethods, ItemMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import ChartCardWrapper from 'components/molecules/chart-card-wrapper/ChartCardWrapper';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import dayjs, { Dayjs } from 'dayjs';
import { WidgetTypeEnum } from 'enums/widget-type.enum';
import useOptions from 'hooks/api/useOptions';
import { get, isEmpty } from 'lodash';
import GraphClassic from 'pages/monitoring/custom-dashboard/detail/_components/widgets/GraphClassic';
import Item from 'pages/monitoring/custom-dashboard/detail/_components/widgets/Item';
import PlainText from 'pages/monitoring/custom-dashboard/detail/_components/widgets/PlainText';
import URL from 'pages/monitoring/custom-dashboard/detail/_components/widgets/URL';
import { useEffect, useMemo, useState } from 'react';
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

const PAGE_KEY = 'MONITORING_HOST_DASHBOARDS';

const HostDashboardPage = () => {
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
        selectDashboards: 'extend',
        hostids: id
      }),
    {
      select: (response) => {
        return get(response, '[0]', {});
      },
      enabled: !!id
    }
  );

  const HOST_DASHBOARDS = get(data, 'dashboards', []);

  const HOST_DASHBOARDS_OPTIONS = useMemo(
    () =>
      HOST_DASHBOARDS
        ? HOST_DASHBOARDS.map((item: any) => ({
            label: item.name, // element nomini yoki boshqa kerakli maydonni kiriting
            value: item.dashboardid // element ID yoki boshqa noyob qiymatni kiriting
          }))
        : [],
    [data, HOST_DASHBOARDS]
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
            <span>{renderItemWithLoading(t('Dashboards', { ns: 'common' }), isLoading)}</span>
          </>
        )
      },
      {
        title: renderItemWithLoading(<>{get(data, 'name', '')}</>, isLoading)
      }
    ],
    [data, isLoading]
  );
  // searchParams dan joriy tanlangan option qiymatini olish yoki birinchisini tanlash
  const selectedDashboard =
    searchParams.get('selected_dashboard') || HOST_DASHBOARDS_OPTIONS[0]?.value;

  // Agar searchParams da qiymat yo‘q bo‘lsa, birinchi option ni tanlangani sifatida o‘rnatish
  useEffect(() => {
    if (!searchParams.get('selected_dashboard') && HOST_DASHBOARDS_OPTIONS.length > 0) {
      searchParams.set('selected_dashboard', HOST_DASHBOARDS_OPTIONS[0].value);
      setSearchParams(searchParams);
    }
  }, [HOST_DASHBOARDS_OPTIONS, searchParams, setSearchParams]);

  const handleChange = (value: string) => {
    searchParams.set('selected_dashboard', value);
    setSearchParams(searchParams);
  };

  const { data: templateDashboards, isRefetching: templateDashboardLoading } = useQuery(
    ['template-dashboard', { selectedDashboard }],
    () =>
      ApiService.AnyRequest('templatedashboard.get', {
        output: 'extend',
        selectPages: 'extend',
        dashboardids: selectedDashboard
      }),
    {
      enabled: !!selectedDashboard
    }
  );

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>
              {t('Dashboards', { ns: 'monitoring' })} ({get(data, 'name')})
            </CustomTitle>
            <Flex gap="middle" align="center" justify="end">
              <CustomDateRangePicker
                value={[
                  Number(get(storedFilters, 'time_from', null)),
                  Number(get(storedFilters, 'time_till', null))
                ]}
                timeInterval={String(get(storedFilters, 'time_interval'))}
              />
              <CustomSelect
                style={{ width: '200px' }}
                options={HOST_DASHBOARDS_OPTIONS}
                onChange={handleChange}
                value={selectedDashboard}
              />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomTabs>
            {get(templateDashboards, '[0].pages', []).map((page, pageIndex) => {
              const name = get(page, 'name', '')
                ? get(page, 'name')
                : `${t('Page')} ${pageIndex + 1}`;
              return (
                <Tabs.TabPane tab={name} key={pageIndex}>
                  <Row gutter={[20, 20]}>
                    {get(page, 'widgets', [])
                      .filter((item: any) =>
                        [
                          WidgetTypeEnum.graph,
                          WidgetTypeEnum.item,
                          WidgetTypeEnum.plaintext,
                          WidgetTypeEnum.url
                        ].includes(item.type)
                      )
                      .map((item, widgetIndex) => (
                        <Col span={12} key={widgetIndex}>
                          <WidgetManager
                            widgetData={item}
                            rangeDate={RANGE_DATE}
                            isLoading={templateDashboardLoading}
                          />
                        </Col>
                      ))}
                  </Row>
                </Tabs.TabPane>
              );
            })}
          </CustomTabs>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default HostDashboardPage;

interface PropsInterface {
  widgetData: any;
  isLoading?: boolean;
  rangeDate: {
    time_from: string | number;
    time_till: string | number;
  };
}

const WidgetManager: React.FC<PropsInterface> = ({ widgetData, rangeDate, isLoading = false }) => {
  const { t } = useTranslation();
  const [widget, setWidget] = useState<React.ReactNode>(null); // Add state for widget

  const widget_type = get(widgetData, 'type');

  const WIDGETS = [
    {
      type: WidgetTypeEnum.graph,
      name: t('Graph', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.item,
      name: t('Item value', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.plaintext,
      name: t('Plain Text', { ns: 'monitoring' })
    },
    {
      type: WidgetTypeEnum.url,
      name: t('URL', { ns: 'monitoring' })
    }
  ];

  const { data: itemsData } = useOptions({
    method: ItemMethods.itemGet,
    params: { output: ['name', 'itemid'], selectHosts: 'extend' },
    options: { label: 'name', value: 'itemid' }
  });

  const { data: graphData } = useOptions({
    method: GraphMethods.graphGet,
    params: { output: ['name', 'graphid'], selectHosts: 'extend' },
    options: { label: 'name', value: 'graphid' }
  });

  const getName = (widgetName: string, widgetType: string) => {
    if (widgetName) {
      return widgetName;
    } else {
      switch (widgetType) {
        case WidgetTypeEnum.graph:
          const source_type =
            widgetData.fields.find((item: any) => item.name === 'source_type') || 0;

          if (source_type == 0) {
            const graphField = widgetData.fields.find((item: any) => item.name === 'graphid');
            const graphid = graphField?.value;

            return graphData.find((item) => item.graphid === graphid)?.name;
          } else {
            const itemField = widgetData.fields.find((item: any) => item.name === 'itemid');
            const itemid = itemField?.value;

            return itemsData.find((item) => item.itemid === itemid)?.name;
          }

        case WidgetTypeEnum.item:
          const itemField = widgetData.fields.find((item: any) => item.name === 'itemid');
          const itemid = itemField?.value;

          return itemsData.find((item) => item.itemid === itemid)?.name;
        default:
          return WIDGETS.find((item) => item.type === widgetType)?.name;
      }
    }
  };

  useEffect(() => {
    // Update widget when widget_type changes
    switch (widget_type) {
      case WidgetTypeEnum.graph:
        setWidget(<GraphClassic widgetData={widgetData} rangeDate={rangeDate} />);
        break;
      case WidgetTypeEnum.plaintext:
        setWidget(<PlainText widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.item:
        setWidget(<Item widgetData={widgetData} />);
        break;
      case WidgetTypeEnum.url:
        setWidget(<URL widgetData={widgetData} />);
        break;
      default:
        setWidget(null);
        break;
    }
  }, [widget_type, widgetData, rangeDate]);

  return (
    <>
      <ChartCardWrapper
        title={getName(get(widgetData, 'name'), get(widgetData, 'type'))}
        loading={isLoading}>
        <div>{widget ? <>{widget}</> : <></>}</div>
      </ChartCardWrapper>
    </>
  );
};
