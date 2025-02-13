import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { TriggerMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { TriggerFormInterface } from 'interfaces/api/trigger.interface';
import { useFullDetailBreadcrumbItems } from 'pages/configuration/templates/breadcrumbs/useFullDetailBreadcrumbItems';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainForm from '../forms/MainForm';

const StyledPage = styled.div``;

const CreateTemplateTriggerPage = () => {
  const { t } = useTranslation();
  const { templateid } = useParams();
  const navigate = useNavigate();
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const mutationCreate = useMutation({
    mutationFn: (values: TriggerFormInterface) =>
      ApiService.AnyRequest(TriggerMethods.triggerCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Trigger created!') as string);
      navigate(`/configuration/templates/triggers?templateids=${JSON.stringify([templateid])}`);
      if (formReset) {
        formReset();
      }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: TriggerFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    await mutationCreate.mutateAsync(values);
  };

  const BREADCRUMB_ITEMS = useFullDetailBreadcrumbItems({
    id: templateid,
    page: t('Triggers') as string
  });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Create trigger')}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <FormWrapper>
            <MainForm
              //@ts-ignore
              handleSubmit={handleSubmit}
              defaultValues={{}}
              actionLoading={mutationCreate.isLoading}
            />
          </FormWrapper>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default CreateTemplateTriggerPage;
