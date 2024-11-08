import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { DiscoveryRuleMethods, ScheduledReportsMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { ScheduledReportFormInterface } from 'interfaces/api/scheduled-report';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import MainForm from '../forms/MainForm';
import { DiscoveryRuleFormInterface } from 'interfaces/api/discovery-rule.interface';

const StyledPage = styled.div``;

const CreateDiscoveryPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [formReset, setFormReset] = useState<(() => void) | null>(null);

  const mutationCreate = useMutation({
    mutationFn: (values: DiscoveryRuleFormInterface) =>
      ApiService.AnyRequest(DiscoveryRuleMethods.dRuleCreate, values),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Discovery rule created!') as string);
      navigate('/configuration/discovery');
      if (formReset) {
        formReset();
      }
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: DiscoveryRuleFormInterface, handleReset: () => void) => {
    setFormReset(() => handleReset);
    await mutationCreate.mutateAsync(values);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Create discovery rule', { ns: 'reports' })}</CustomTitle>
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

export default CreateDiscoveryPage;
