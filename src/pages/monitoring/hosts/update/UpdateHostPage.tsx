import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { get, isArray, isEmpty } from 'lodash';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainHostForm from '../forms/MainForm';
import { HostFormInterface } from 'interfaces/api/host.interface';
import { prepareHostForEditDto } from 'services/prepare-data/host.dto';
import { useDetailBreadcrumbItems } from '../breadcrumbs/useDetailBreadcrumbItems';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';

const StyledPage = styled.div``;

const UpdateHostPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isClone, setIsClone] = useState<boolean>(false);
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const { id } = useParams();

  const updateElementState = useQuery({
    queryKey: ['host-one', id],
    queryFn: () =>
      ApiService.AnyRequest(HostMethods.hostGet, {
        hostids: id,
        // selectTriggers: 'extend',
        // selectHttpTests: 'extend',
        // selectDashboards: 'extend',
        // selectGraphs: 'extend',
        selectGroups: 'extend',
        // selectItems: 'extend',
        // selectParentTemplates: 'extend',
        selectMacros: 'extend',
        selectInventory: 'extend',
        selectTemplates: 'extend',
        selectInterfaces: 'extend',
        // selectValueMaps: 'extend',
        // selectInheritedTags: ['tag', 'value'],
        selectTags: ['tag', 'value']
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
      ApiService.AnyRequest(HostMethods.hostDelete, [value]),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Host deleted !') as string);
      navigate('/monitoring/hosts');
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
    mutationFn: (values: HostFormInterface) =>
      ApiService.AnyRequest(HostMethods.hostCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Host created !') as string);
      navigate('/monitoring/hosts');
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: HostFormInterface) =>
      ApiService.AnyRequest(HostMethods.hostUpdate, { hostid: id, ...values }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Host updated !') as string);
      navigate('/monitoring/hosts');
      // if (formReset) {
      //   formReset();
      // }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: HostFormInterface, handleReset: () => void) => {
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
              ? t('Update host', { ns: 'monitoring' })
              : t('New host', { ns: 'monitoring' })}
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
              handleSubmit={handleSubmit}
              defaultValues={prepareHostForEditDto({ ...get(updateElementState, 'data', {}) })}
              actionLoading={!isClone ? mutationUpdate.isLoading : mutationClone.isLoading}
              isClone={isClone}
              updateButtons={
                <>
                  <CustomButton
                    htmlType="button"
                    onClick={() => {
                      navigate('/monitoring/hosts');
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

export default UpdateHostPage;
