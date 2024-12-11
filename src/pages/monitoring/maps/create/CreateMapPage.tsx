import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { MapMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { MapFormInterface } from 'interfaces/api/map.interface';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainForm from '../forms/MainForm';

const StyledPage = styled.div``;

const CreateMapPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const mutationCreate = useMutation({
    mutationFn: (values: MapFormInterface) => ApiService.AnyRequest(MapMethods.mapCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Map created!') as string);
      navigate('/monitoring/maps');
      if (formReset) {
        formReset();
      }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: MapFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    await mutationCreate.mutateAsync(values);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Create network map', { ns: 'monitoring' })}</CustomTitle>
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

export default CreateMapPage;
