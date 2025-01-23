import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { ItemMethods } from 'api/Methods';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { ItemFormInterface } from 'interfaces/api/item.interface';
import { useFullDetailBreadcrumbItems } from 'pages/configuration/templates/breadcrumbs/useFullDetailBreadcrumbItems';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainForm from '../forms/MainForm';

const StyledPage = styled.div``;

const CreateTemplateItemPage = () => {
  const { t } = useTranslation();
  const { templateid } = useParams();
  const navigate = useNavigate();
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const mutationCreate = useMutation({
    mutationFn: (values: ItemFormInterface) =>
      ApiService.AnyRequest(ItemMethods.itemCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Item created!') as string);
      navigate(`/configuration/templates/items?templateids=${JSON.stringify([templateid])}`);
      if (formReset) {
        formReset();
      }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: ItemFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    await mutationCreate.mutateAsync(values);
  };

  const BREADCRUMB_ITEMS = useFullDetailBreadcrumbItems({ id: templateid, page: t('Items') });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Create item')}</CustomTitle>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <FormWrapper>
            <MainForm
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

export default CreateTemplateItemPage;
