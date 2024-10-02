import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { DashboardMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { DashboardFormInterface } from 'interfaces/api/dashboard.interface';
import { get, isArray, isEmpty } from 'lodash';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { prepareDashboardForEditDto } from 'services/prepare-data/dashboard.dto';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import { useDetailBreadcrumbItems } from '../breadcrumbs/useDetailBreadcrumbItems';
import MainHostForm from '../forms/MainForm';

const StyledPage = styled.div``;

const UpdateCustomDashboardPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isClone, setIsClone] = useState<boolean>(false);
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const { id } = useParams();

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

  const mutationDelete = useMutation({
    mutationFn: (value: string | number | undefined) =>
      ApiService.AnyRequest(DashboardMethods.dashboardDelete, [value]),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Dashboard deleted !') as string);
      navigate('/monitoring/custom-dashboard');
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleDelete = async () => {
    await mutationDelete.mutateAsync(id);
  };

  const mutationClone = useMutation({
    mutationFn: (values: DashboardFormInterface) =>
      ApiService.AnyRequest(DashboardMethods.dashboardCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Dashboard created !') as string);
      navigate('/monitoring/dashboard');
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: DashboardFormInterface) =>
      ApiService.AnyRequest(DashboardMethods.dashboardUpdate, { dashboardid: id, ...values }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Dashboard updated !') as string);
      navigate('/monitoring/custom-dashboard');
      // if (formReset) {
      //   formReset();
      // }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: DashboardFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    const { uuid, ...rest } = values;
    if (!isClone) {
      await mutationUpdate.mutateAsync(rest);
    } else {
      await mutationClone.mutateAsync(rest);
    }
  };

  const BREADCRUMB_ITEMS = useDetailBreadcrumbItems({
    data: get(updateElementState, 'data', {}),
    loading: updateElementState.isLoading
  });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>
            {!isClone
              ? t('Update dashboard', { ns: 'monitoring' })
              : t('New dashboard', { ns: 'monitoring' })}
          </CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <FormWrapper
            isError={updateElementState.isError}
            isLoading={updateElementState.isLoading}>
            <MainHostForm
              //@ts-ignore
              handleSubmit={handleSubmit}
              defaultValues={prepareDashboardForEditDto({ ...get(updateElementState, 'data', {}) })}
              actionLoading={!isClone ? mutationUpdate.isLoading : mutationClone.isLoading}
              isClone={isClone}
              updateButtons={
                <>
                  <CustomButton
                    htmlType="button"
                    onClick={() => {
                      navigate('/monitoring/custom-dashboard');
                    }}>
                    {t('Cancel')}
                  </CustomButton>
                  <CustomModalConfirm
                    isLoading={mutationDelete.isLoading}
                    isSuccess={mutationDelete.isSuccess}
                    trigger={<CustomButton danger>{t('Delete')}</CustomButton>}
                    onOk={() => handleDelete()}
                    content={t(`Delete ?`) as string}
                  />
                  <CustomModalConfirm
                    quicklyClose={true}
                    trigger={<CustomButton htmlType="button">{t('Clone')}</CustomButton>}
                    onOk={() => setIsClone(true)}
                    content={t(`Clone ?`) as string}
                  />
                  <CustomButton
                    type="primary"
                    htmlType="submit"
                    loading={mutationUpdate.isLoading}
                    disabled={mutationUpdate.isLoading}>
                    {t('Update')}
                  </CustomButton>
                </>
              }
            />
          </FormWrapper>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default UpdateCustomDashboardPage;
