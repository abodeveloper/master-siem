import { RiDashboard3Fill } from '@remixicon/react';
import { Card, Col, Flex, Form, Popover, Row, Tabs } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomInputNumber from 'components/form-elements/custom-input-number/CustomInputNumber';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import BackButton from 'components/molecules/back-button/BackButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import ItemGraph from 'components/siem-graphs/ItemGraph';
import dayjs from 'dayjs';
import useItemData from 'hooks/api/useItemData';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { Controller, FormProvider, useForm, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import useFilterStore from 'store/useFilterStore';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import config from 'utils/config';
import {
  findSortOrderIndex,
  getUnixTimeFromInterval,
  syncFiltersToSearchParams,
  syncSearchParamsToFilters
} from 'utils/helper';
import { renderItemWithLoading } from 'utils/helper-return-tsx';
import { formatDateTime } from 'utils/time-formatter';

const StyledPage = styled.div``;

const PAGE_KEY = 'MONITORING_ITEM_VALUES';

type FilterFormData = {
  value: string;
  all_limit: string;
};

const ItemValuesPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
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
    value: '',
    all_limit: '50'
  };

  const DEFAULT_FILTER_TIME_VALUES = {
    time_interval: period_default,
    time_from: String(getUnixTimeFromInterval(period_default)),
    time_till: String(dayjs().unix())
  };

  const DEFAULT_TABLE_VALUES = {
    page: 1,
    limit: config.DEFAULT_PAGE_SIZE,
    sortfield: ['clock'],
    sortorder: ['DESC']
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

  const { data: itemData = [], isLoading: isLoadingItemData } = useQuery(
    ['item-data', id],
    () =>
      ApiService.AnyRequest('item.get', {
        output: 'extend',
        selectHosts: 'extend',
        itemids: id
      }),
    {
      enabled: !!id
    }
  );

  const defaultFilters = {
    output: 'extend',
    itemids: get(itemData[0], 'itemid'),
    history: get(itemData[0], 'value_type'),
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
    }),

    search: {
      ...(get(FILTER_FIELDS, 'value') && {
        value: get(storedFilters, 'value')
      })
    },

    ...(get(FILTER_FIELDS, 'all_limit') && {
      all_limit: get(FILTER_FIELDS, 'all_limit')
    }),

    page: get(storedFilters, 'page', DEFAULT_TABLE_VALUES.page),
    limit: get(storedFilters, 'limit', DEFAULT_TABLE_VALUES.limit),

    sortfield: get(storedFilters, 'sortfield', DEFAULT_TABLE_VALUES.sortfield),
    sortorder: get(storedFilters, 'sortorder', DEFAULT_TABLE_VALUES.sortorder)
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

  const methods = useForm<FilterFormData>({
    defaultValues: DEFAULT_FILTER_FORM_VALUES as Partial<FilterFormData>
  });

  const { reset } = methods;

  useEffect(() => {
    reset(FILTER_FIELDS);
  }, [FILTER_FIELDS]);

  const item_value_type = get(itemData[0], 'value_type');

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Timestamp', { ns: 'monitoring' }),
        dataIndex: 'clock',
        width: 200,
        sorter: true,
        defaultSortOrder: `${findSortOrderIndex('clock', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (clock: string) => <>{formatDateTime(clock)}</>
      },
      {
        title: t('Value', { ns: 'monitoring' }),
        dataIndex: 'value',
        render: (value: string) => {
          if (item_value_type === '0' || item_value_type === '3') {
            return (
              <>
                {value} {get(itemData[0], 'units')}
              </>
            );
          } else {
            const displayText = String(value).slice(0, 30);
            const isTruncated = String(value).length > 30;

            return isTruncated ? (
              <Popover
                key={value}
                content={
                  <div style={{ width: '400px', maxHeight: '400px', overflow: 'auto' }}>
                    {value}
                  </div>
                }>
                {displayText}...
              </Popover>
            ) : (
              <>{value}</>
            );
          }
        }
      }
    ],
    [search, itemData, item_value_type]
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
          <NavLink to={'/monitoring/latest-data'}>{t('Latest data', { ns: 'common' })}</NavLink>,
          isLoadingItemData
        )
      },
      {
        title: renderItemWithLoading(<>{get(itemData[0], 'name', '')}</>, isLoadingItemData)
      }
    ],
    [itemData, isLoadingItemData]
  );
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const handleTabChange = (key: string) => {
    searchParams.set('activeTab', key);
    setSearchParams(searchParams, { replace: true });
  };

  const activeTab = searchParams.get('activeTab') || '2';

  const { data: itemValueData, isLoading: itemValueDataLoading } = useItemData(
    Number(id),
    60,
    storedFilters
  );

  return (
    <StyledPage>
      <Row gutter={[14, 14]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>
              {get(itemData[0], 'hosts[0].name')}
              {':'} {get(itemData[0], 'name')}
            </CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                value={[
                  Number(get(storedFilters, 'time_from', null)),
                  Number(get(storedFilters, 'time_till', null))
                ]}
                timeInterval={String(get(storedFilters, 'time_interval'))}
              />
              <FilterButton onClick={() => setFilterOpen(true)} />
              <BackButton />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
          <CustomTabs activeKey={activeTab} onChange={handleTabChange}>
            {(item_value_type === '0' || item_value_type === '3') && (
              <Tabs.TabPane tab={t('Graph', { ns: 'monitoring' })} key="1">
                <Card>
                  <ItemGraph
                    data={itemValueData}
                    gridHeight={400}
                    isLoading={itemValueDataLoading}
                  />
                </Card>
              </Tabs.TabPane>
            )}
            <Tabs.TabPane tab={t('Values', { ns: 'monitoring' })} key="2">
              <CustomDataTable
                rowKey={'clock'}
                columns={DATA_COLUMNS}
                dataSource={get(data, 'data', [])}
                loading={isLoading || isRefetching}
                pagination={{
                  current: defaultFilters.page as number,
                  pageSize: defaultFilters.limit as number,
                  total: TOTAL_COUNT
                }}
              />
            </Tabs.TabPane>
          </CustomTabs>
          <FormProvider {...methods}>
            <CustomFilterDrawer
              open={filterOpen}
              onClose={() => setFilterOpen(false)}
              DEFAULT_FILTER_FORM_VALUES={DEFAULT_FILTER_FORM_VALUES}
              loading={isLoading}
              disabled={isLoading || isRefetching}>
              <FilterForm value_type={item_value_type} />
            </CustomFilterDrawer>
          </FormProvider>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default ItemValuesPage;

const FilterForm = ({ value_type }: { value_type: string }) => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors }
  } = useFormContext();

  return (
    <Row gutter={[16, 16]}>
      {(value_type === '1' || value_type === '2' || value_type === '4') && (
        <Col span={24}>
          <Form.Item label={t('Value', { ns: 'monitoring' })} required={false}>
            <Controller
              name="value"
              control={control}
              render={({ field }) => <CustomInput {...field} />}
            />
          </Form.Item>
        </Col>
      )}

      <Col span={24}>
        <Form.Item label={t('Limit', { ns: 'monitoring' })} required={false}>
          <Controller
            name="all_limit"
            control={control}
            render={({ field }) => <CustomInputNumber {...field} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};
