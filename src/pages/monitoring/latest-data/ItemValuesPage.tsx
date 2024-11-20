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
import dayjs, { Dayjs } from 'dayjs';
import useItemData from 'hooks/api/useItemData';
import { get, isEmpty } from 'lodash';
import { useEffect, useMemo, useState } from 'react';
import { Controller, FormProvider, useForm, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { NavLink, useLocation, useParams, useSearchParams } from 'react-router-dom';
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

  const { getFilters, setPageFilters } = useFilterStore();
  const storedFilters = getFilters(PAGE_KEY);

  // Search Paramsdan filterlarni filter storega saqlash
  useEffect(() => {
    syncFiltersToSearchParams(storedFilters, searchParams, setSearchParams);
  }, [storedFilters]);

  useEffect(() => {
    syncSearchParamsToFilters(search, setPageFilters, PAGE_KEY);
  }, [search]);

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

  const filterFields = {
    value: searchParams.get('value') || '',
    all_limit: searchParams.get('all_limit') || '',
    time_from: searchParams.get('time_from')
      ? String(searchParams.get('time_from'))
      : String(getUnixTimeFromInterval(period_default)),
    time_till: searchParams.get('time_till')
      ? String(searchParams.get('time_till'))
      : String(dayjs().unix())
  };

  const defaultFilters = {
    output: 'extend',
    itemids: get(itemData[0], 'itemid'),
    history: get(itemData[0], 'value_type'),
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

    search: {
      ...(get(filterFields, 'value') && {
        value: get(filterFields, 'value')
      })
    },

    ...(get(filterFields, 'all_limit') && {
      all_limit: get(filterFields, 'all_limit')
    }),

    // pagination
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : config.DEFAULT_PAGE_SIZE,

    // sort
    sortfield: searchParams.get('sortfield')
      ? JSON.parse(String(searchParams.get('sortfield')))
      : ['clock'],
    sortorder: searchParams.get('sortorder')
      ? JSON.parse(String(searchParams.get('sortorder')))
      : ['DESC']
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
      enabled: !!itemData
    }
  );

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
      preservedParams.set('page', '1');
      preservedParams.set('limit', params.get('limit') || String(config.DEFAULT_PAGE_SIZE));
      return preservedParams;
    });
    reset();
  };

  const onSubmit = async (values: FilterFormData): Promise<void> => {
    for (const [key, value] of Object.entries(values)) {
      if (value !== undefined && value !== null && value !== '') {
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

  const handleDateChange = (
    dates: [Dayjs | null, Dayjs | null] | null,
    dateStrings: [string, string]
  ) => {
    if (dates && !isEmpty(dates)) {
      // Avvalgi saqlangan filtrlarni olish
      const filtersToSave = storedFilters ? storedFilters : {};

      // time_from va time_till uchun o'zgartirishlarni qo'shish
      if (dates[0]) {
        const time_from = dates[0].toString();
        searchParams.set('time_from', time_from);
        filtersToSave.time_from = time_from;
      }

      if (dates[1]) {
        const time_till = dates[1].toString();
        searchParams.set('time_till', time_till);
        filtersToSave.time_till = time_till;
      }

      setPageFilters(PAGE_KEY, filtersToSave);
    }
    setSearchParams(searchParams);
  };

  const handleTabChange = (key: string) => {
    searchParams.set('activeTab', key);
    setSearchParams(searchParams);
  };

  const activeTab = searchParams.get('activeTab') || '1';

  const { data: itemValueData, isLoading: itemValueDataLoading } = useItemData(
    Number(id),
    60,
    filterFields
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
              <BackButton path="/monitoring/latest-data" />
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
              <CustomFilterDrawer
                open={filterOpen}
                onClose={() => setFilterOpen(false)}
                onFinish={handleSubmit(onSubmit)}
                onReset={onReset}
                loading={isLoading}
                disabled={isLoading || isRefetching}>
                <FormProvider {...methods}>
                  <FilterForm value_type={item_value_type} />
                </FormProvider>
              </CustomFilterDrawer>
            </Tabs.TabPane>
          </CustomTabs>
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
