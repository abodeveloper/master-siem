import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { HostGroupMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { HostGroupFormInterface } from 'interfaces/api/host-group.interface';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainForm from '../forms/MainForm';

const StyledPage = styled.div``;

const CreateHostGroupsPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const mutationCreate = useMutation({
    mutationFn: (values: HostGroupFormInterface) =>
      ApiService.AnyRequest(HostGroupMethods.hostGroupCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Host group created!') as string);
      navigate('/configuration/host-groups');
      if (formReset) {
        formReset();
      }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: HostGroupFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    await mutationCreate.mutateAsync(values);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Create host group', { ns: 'configuration' })}</CustomTitle>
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

export default CreateHostGroupsPage;
