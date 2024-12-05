import { Col, Flex, Row, Spin, Tabs } from 'antd';
import ApiService from 'api/ApiService';
import { DashboardMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import CustomDateRangePicker from 'components/form-elements/custom-date-range-picker/CustomDateRangePicker';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import dayjs from 'dayjs';
import { get, isArray, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import useFilterStore from 'store/useFilterStore';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import {
  getUnixTimeFromInterval,
  handleSuccessNotification,
  syncFiltersToSearchParams,
  syncSearchParamsToFilters
} from 'utils/helper';
import { useDetailBreadcrumbItems } from '../breadcrumbs/useDetailBreadcrumbItems';
import CreatePage from './_components/CreatePage';
import CreateWidget from './_components/CreateWidget';
import EditPage from './_components/EditPage';
import PageWidgets from './_components/PageWidgets';

const PAGE_KEY = 'MONITORING_DASHBOARD_DETAIL';

const DashboardDetailPage = () => {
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

  const [dashboard, setDashboard] = useState({});
  const [isEdit, setIsEdit] = useState(false);

  const [activeKey, setActiveKey] = useState('0');

  const handleTabChange = (key: string) => {
    setActiveKey(key); // Har safar tab o'zgarsa aktiv tabni yangilash
  };

  const updateElementState = useQuery({
    queryKey: ['dashboard-one', id],
    queryFn: () =>
      ApiService.AnyRequest(DashboardMethods.dashboardGet, {
        dashboardids: id,
        selectUsers: 'extend',
        selectUserGroups: 'extend',
        selectPages: 'extend'
      }),
    select: (response) => {
      if (isArray(response) && !isEmpty(response)) {
        return response[0];
      }
      return null;
    }
  });

  const updateDashboardMutation = useMutation({
    mutationFn: (formData: FormData) =>
      ApiService.AnyRequest(DashboardMethods.dashboardUpdate, { ...formData }),
    onSuccess: () => {
      handleSuccessNotification(t('Dashboard updated successfully !') as string);
      updateElementState.refetch();
      setIsEdit(false);
    },
    onError: (error) => {
      console.log(error);
    }
  });

  const saveChanges = () => {
    const updateDashboardData: any = {
      dashboardid: get(updateElementState, 'data.dashboardid'),
      ...get(updateElementState, 'data'),
      pages: [...get(dashboard, 'pages', [])]
    };

    const { uuid, ...rest } = updateDashboardData;

    updateDashboardMutation.mutateAsync(rest);
  };

  const deletePage = (deleteIndex: number) => {
    const submitData: any = {
      ...dashboard,
      pages: [...get(dashboard, 'pages', []).filter((item, index) => index !== deleteIndex)]
    };
    const { uuid, ...rest } = submitData;
    setDashboard(submitData);
    if (activeKey !== '0') {
      setActiveKey(String(Number(activeKey) - 1));
    }
  };

  useEffect(() => {
    setDashboard(get(updateElementState, 'data', {}));
  }, [JSON.stringify(updateElementState)]);

  const BREADCRUMB_ITEMS = useDetailBreadcrumbItems({
    data: get(updateElementState, 'data', {}),
    loading: updateElementState.isLoading
  });

  return (
    <>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{get(dashboard, 'name')}</CustomTitle>
            <Flex gap="middle">
              <CustomDateRangePicker
                value={[
                  Number(get(storedFilters, 'time_from', null)),
                  Number(get(storedFilters, 'time_till', null))
                ]}
                timeInterval={String(get(storedFilters, 'time_interval'))}
              />
              {isEdit ? (
                <>
                  <CreatePage dashboard={dashboard} setDashboard={setDashboard} />
                  <CustomButton size="large" type="primary" onClick={() => saveChanges()}>
                    {t('Save changes')}
                  </CustomButton>
                  <CustomButton
                    size="large"
                    type="default"
                    onClick={() => {
                      setIsEdit(false);
                      setDashboard(get(updateElementState, 'data', {}));
                    }}>
                    {t('Cancel')}
                  </CustomButton>
                </>
              ) : (
                <CustomButton size="large" type="primary" onClick={() => setIsEdit(true)}>
                  {t('Edit dashboard')}
                </CustomButton>
              )}
            </Flex>
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          {updateElementState.isLoading ||
          //updateElementState.isRefetching ||
          updateDashboardMutation.isLoading ? (
            <Loading />
          ) : (
            <CustomTabs activeKey={activeKey} onChange={handleTabChange}>
              {get(dashboard, 'pages', [])?.map((page, index) => (
                <>
                  <Tabs.TabPane
                    tab={
                      <div>
                        {get(page, 'name') === ''
                          ? `${t('Page', { ns: 'monitoring' })} ${index + 1}`
                          : get(page, 'name')}
                      </div>
                    }
                    key={index}>
                    <Flex gap={'20px'} vertical>
                      <Flex align="center" justify="end" gap={'middle'}>
                        {isEdit && (
                          <>
                            <CustomModalConfirm
                              quicklyClose={true}
                              trigger={
                                <CustomButton size="large" type="primary" danger>
                                  {t('Delete')}
                                </CustomButton>
                              }
                              onOk={() => deletePage(index)}
                              content={String(t('Delete dashboard page ?', { ns: 'common' }))}
                            />
                            <EditPage
                              pageIndex={index}
                              dashboard={dashboard}
                              setDashboard={setDashboard}
                            />
                            <CreateWidget
                              pageIndex={index}
                              dashboard={dashboard}
                              setDashboard={setDashboard}
                            />
                          </>
                        )}
                      </Flex>
                      <div>
                        <PageWidgets
                          dashboard={dashboard}
                          setDashboard={setDashboard}
                          pageIndex={index}
                          widgets={get(page, 'widgets', [])}
                          isEdit={isEdit}
                          setIsEdit={setIsEdit}
                          rangeDate={RANGE_DATE}
                        />
                      </div>
                    </Flex>
                  </Tabs.TabPane>
                </>
              ))}
            </CustomTabs>
          )}
        </Col>
      </Row>
    </>
  );
};

export default DashboardDetailPage;

export const StyledLoading = styled.div`
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Loading = () => {
  const { t } = useTranslation();

  return (
    <StyledLoading>
      <Spin tip={t('Loading')} size="large"></Spin>
    </StyledLoading>
  );
};
