import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { TriggerMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { TriggerFormInterface } from 'interfaces/api/trigger.interface';
import { get, isArray, isEmpty } from 'lodash';
import { useFullDetailBreadcrumbItems } from 'pages/configuration/templates/breadcrumbs/useFullDetailBreadcrumbItems';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { prepareTriggerForEditDto } from 'services/prepare-data/trigger.dto';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainHostForm from '../forms/MainForm';

const StyledPage = styled.div``;

const UpdateTemplateTriggerPage = () => {
  const { t } = useTranslation();
  const { templateid, triggerid } = useParams();
  const navigate = useNavigate();
  const [isClone, setIsClone] = useState<boolean>(false);
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const updateElementState = useQuery({
    queryKey: ['trigger-one', triggerid],
    queryFn: () =>
      ApiService.AnyRequest(TriggerMethods.triggerGet, {
        trigerids: triggerid,
        selectPreprocessing: 'extend',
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
      ApiService.AnyRequest(TriggerMethods.triggerDelete, [value]),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Trigger deleted !') as string);
      navigate('/configuration/templates');
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleDelete = async () => {
    await mutationDelete.mutateAsync(triggerid);
  };

  const mutationClone = useMutation({
    mutationFn: (values: TriggerFormInterface) =>
      ApiService.AnyRequest(TriggerMethods.triggerCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Trigger created !') as string);
      navigate(`/configuration/templates/triggers?templateids=${JSON.stringify([templateid])}`);
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: TriggerFormInterface) =>
      ApiService.AnyRequest(TriggerMethods.triggerUpdate, { triggerid: triggerid, ...values }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Item updated !') as string);
      navigate(`/configuration/templates/triggers?templateids=${JSON.stringify([templateid])}`);
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: TriggerFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    const { uuid, ...rest } = values;
    if (!isClone) {
      await mutationUpdate.mutateAsync(rest);
    } else {
      await mutationClone.mutateAsync(rest);
    }
  };

  const BREADCRUMB_ITEMS = useFullDetailBreadcrumbItems({ id: templateid });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{!isClone ? t('Update trigger') : t('New trigger')}</CustomTitle>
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
              defaultValues={prepareTriggerForEditDto({ ...get(updateElementState, 'data', {}) })}
              actionLoading={!isClone ? mutationUpdate.isLoading : mutationClone.isLoading}
              isClone={isClone}
              updateButtons={
                <>
                  <CustomButton
                    htmlType="button"
                    onClick={() => {
                      navigate(
                        `/configuration/templates/triggers?templateids=${JSON.stringify([templateid])}`
                      );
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

export default UpdateTemplateTriggerPage;
