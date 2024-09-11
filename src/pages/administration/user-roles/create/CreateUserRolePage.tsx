import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { UserRoleMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { UserRoleFormInterface } from 'interfaces/api/user-role.interface';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainForm from '../forms/MainForm';

const StyledPage = styled.div``;

const CreateUserRolePage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const mutationCreate = useMutation({
    mutationFn: (values: UserRoleFormInterface) =>
      ApiService.AnyRequest(UserRoleMethods.userRoleCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('User role created!') as string);
      navigate('/administration/user-roles');
      if (formReset) {
        formReset();
      }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: UserRoleFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    await mutationCreate.mutateAsync(values);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Create user role', { ns: 'administration' })}</CustomTitle>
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

export default CreateUserRolePage;
