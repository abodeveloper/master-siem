import { Col, Flex, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import dayjs, { Dayjs } from 'dayjs';
import { defer, get, isEmpty } from 'lodash';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { useLocation, useParams, useSearchParams } from 'react-router-dom';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import config from 'utils/config';
import { findSortOrderIndex, getUnixTimeFromInterval } from 'utils/helper';
import { formatDateTime } from 'utils/time-formatter';
import { useListBreadcrumbItems } from './breadcrumbs/useListBreadcrumbItems';

const StyledPage = styled.div``;

const ItemValuesPage = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const {
    settings: { period_default }
  } = useSettingsStore();

  const { search } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const { data: itemData = [] } = useQuery(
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

    // pagination
    page: searchParams.get('page') ? Number(searchParams.get('page')) : 1,
    limit: searchParams.get('limit') ? Number(searchParams.get('limit')) : config.DEFAULT_PAGE_SIZE
  };

  const { data, isLoading, isError, isFetching, refetch, isRefetching, ...rest } = useQuery(
    ['history-data', { ...defaultFilters }],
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

//   const DATA_COLUMNS = [
//     {
//       title: t('Timestamp', { ns: 'monitoring' }),
//       dataIndex: 'clock',
//       render: (value: string) => <>{formatDateTime(value)}</>
//     },
//     {
//       title: t('Value', { ns: 'monitoring' }),
//       dataIndex: 'value',
//       render: (value: string, row: any) => (
//         <>
//           {value} {get(itemData[0], 'units')}
//         </>
//       )
//     }
//   ];

  const DATA_COLUMNS = useMemo(
    () => [
      {
        title: t('Timestamp', { ns: 'monitoring' }),
        dataIndex: 'clock',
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
        sorter: true,
        defaultSortOrder: `${findSortOrderIndex('value', defaultFilters)}` as
          | 'ascend'
          | 'descend'
          | undefined,
        render: (value: string, row: any) => (
          <>
            {value} {get(itemData[0], 'units')}
          </>
        )
      }
    ],
    [search]
  );

  const BREADCRUMB_ITEMS = useListBreadcrumbItems();
  const TOTAL_COUNT = get(data, 'pagination.total_count', 0);

  const handleDateChange = (
    dates: [Dayjs | null, Dayjs | null] | null,
    dateStrings: [string, string]
  ) => {
    if (dates && !isEmpty(dates)) {
      if (dates[0]) {
        searchParams.set('time_from', dates[0].toString());
      }
      if (dates[1]) {
        searchParams.set('time_till', dates[1].toString());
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
              {get(itemData[0], 'hosts[0].name')} {get(itemData[0], 'name')}
            </CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                defaultValue={[
                  get(filterFields, 'time_from')
                    ? dayjs.unix(Number(get(filterFields, 'time_from')))
                    : null,
                  get(filterFields, 'time_till')
                    ? dayjs.unix(Number(get(filterFields, 'time_till')))
                    : null
                ]}
                onChange={handleDateChange}
              />
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24} style={{ marginTop: '20px' }}>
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
        </Col>
      </Row>
    </StyledPage>
  );
};

export default ItemValuesPage;
