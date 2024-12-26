import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { ImageMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { ImageFormInterface } from 'interfaces/api/image.interface';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainForm from '../forms/MainForm';

const StyledPage = styled.div``;

const CreateImagesPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const mutationCreate = useMutation({
    mutationFn: (values: ImageFormInterface) =>
      ApiService.AnyRequest(ImageMethods.imageCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Image created!') as string);
      navigate('/administration/general/images');
      if (formReset) {
        formReset();
      }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: ImageFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    await mutationCreate.mutateAsync(values);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Create image', { ns: 'administration' })}</CustomTitle>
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

export default CreateImagesPage;
