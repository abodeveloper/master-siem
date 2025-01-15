import { RiDashboard3Fill } from '@remixicon/react';
import { Col, Flex, Form, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import BackButton from 'components/molecules/back-button/BackButton';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomFilterDrawer from 'components/molecules/custom-filter-drawer/CustomFilterDrawer';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FilterButton from 'components/molecules/filter-button/FilterButton';
import dayjs from 'dayjs';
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
import { formatString, renderItemWithLoading } from 'utils/helper-return-tsx';
import { formatDateTime } from 'utils/time-formatter';

const StyledPage = styled.div``;

const PAGE_KEY = 'MONITORING_ITEM_HISTORY_VALUES';

type FilterFormData = {
  value: string;
};

const ItemHistoryPage = () => {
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
    value: ''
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

  const defaultFilters = !isEmpty(itemData)
    ? {
        output: 'extend',
        itemids: get(itemData[0], 'itemid'),
        history: get(itemData[0], 'value_type'),
        ...(get(storedFilters, 'time_from') && {
          timestamp_from: isEmpty(get(storedFilters, 'time_from'))
            ? null
            : Number(get(storedFilters, 'time_from'))
        }),
        ...(get(storedFilters, 'time_till') && {
          timestamp_till: isEmpty(get(storedFilters, 'time_till'))
            ? null
            : Number(get(storedFilters, 'time_till'))
        }),
        search: {
          ...(get(FILTER_FIELDS, 'value') && {
            value: get(storedFilters, 'value')
          })
        },
        page: get(storedFilters, 'page', DEFAULT_TABLE_VALUES.page),
        limit: get(storedFilters, 'limit', DEFAULT_TABLE_VALUES.limit),
        sortfield: get(storedFilters, 'sortfield', DEFAULT_TABLE_VALUES.sortfield),
        sortorder: get(storedFilters, 'sortorder', DEFAULT_TABLE_VALUES.sortorder)
      }
    : null;

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery(
    ['history-data', defaultFilters],
    () => ApiService.AnyRequest('history.get_with_pagination', defaultFilters),
    {
      select: (response) => ({
        data: get(response, 'data', {}),
        pagination: get(response, 'pagination', {})
      }),
      enabled: !!!isEmpty(itemData) && !!storedFilters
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

  const DATA_COLUMNS = useMemo(() => {
    if (item_value_type === '2') {
      return [
        {
          title: t('Timestamp', { ns: 'monitoring' }),
          dataIndex: 'clock',
          width: 200,
          sorter: true,
          defaultSortOrder: `${findSortOrderIndex('clock', defaultFilters)}` as
            | 'ascend'
            | 'descend'
            | undefined,
          render: (clock: string) => <>{formatDateTime(clock, 'YYYY-MM-DD HH:mm:ss')}</>
        },
        {
          title: t('Local time', { ns: 'monitoring' }),
          dataIndex: 'timestamp',
          width: 200,
          render: (clock: string) => <>{formatDateTime(clock, 'YYYY-MM-DD HH:mm:ss')}</>
        },
        {
          title: t('Source', { ns: 'monitoring' }),
          dataIndex: 'source'
        },
        {
          title: t('Severity', { ns: 'configuration' }),
          dataIndex: 'severity',
          render: (value: string) => {
            switch (value) {
              case '0':
                return <>{t('Default', { ns: 'monitoring' })}</>;
              case '1':
                return <>{t('Information', { ns: 'monitoring' })}</>;
              case '2':
                return <>{t('Warning', { ns: 'monitoring' })}</>;
              case '4':
                return <>{t('Error', { ns: 'monitoring' })}</>;
              case '7':
                return <>{t('Failure Audit', { ns: 'monitoring' })}</>;
              case '8':
                return <>{t('Success Audit', { ns: 'monitoring' })}</>;
              case '9':
                return <>{t('Critical', { ns: 'monitoring' })}</>;
              case '10':
                return <>{t('Verbose', { ns: 'monitoring' })}</>;
              default:
                return <>{t('Unknown', { ns: 'monitoring' })}</>;
            }
          }
        },
        {
          title: t('Event ID', { ns: 'monitoring' }),
          dataIndex: 'logeventid'
        },
        {
          title: t('Value', { ns: 'monitoring' }),
          dataIndex: 'value',
          render: (value: string) => <>{formatString(value)}</>
        }
      ];
    } else {
      return [
        {
          title: t('Timestamp', { ns: 'monitoring' }),
          dataIndex: 'clock',
          width: 200,
          sorter: true,
          defaultSortOrder: `${findSortOrderIndex('clock', defaultFilters)}` as
            | 'ascend'
            | 'descend'
            | undefined,
          render: (clock: string) => <>{formatDateTime(clock, 'YYYY-MM-DD HH:mm:ss')}</>
        },
        {
          title: t('Value', { ns: 'monitoring' }),
          dataIndex: 'value',
          render: (value: string) => <>{formatString(value)}</>
        }
      ];
    }
  }, [search, itemData, item_value_type]);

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
          <CustomDataTable
            rowKey={(record, index) => `row-${index}-${record.ns}`}
            columns={DATA_COLUMNS}
            dataSource={get(data, 'data', [])}
            loading={isLoading || isRefetching}
            pagination={{
              current: defaultFilters?.page as number,
              pageSize: defaultFilters?.limit as number,
              total: TOTAL_COUNT
            }}
          />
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

export default ItemHistoryPage;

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
    </Row>
  );
};
