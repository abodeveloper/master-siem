import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { UserMacrosMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { SettingsFormInterface } from 'interfaces/api/settings.inferface';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';

export function prepareSettingsForEditDto(item: any) {
  return {
    macros: [...item]
  };
}

const StyledPage = styled.div``;

const MacrosPage = () => {
  const { t } = useTranslation();

  const updateElementState = useQuery({
    queryKey: ['macros'],
    queryFn: () =>
      ApiService.AnyRequest(UserMacrosMethods.userMacroGet, {
        output: 'extend',
        globalmacro: true
      }),
    select: (response) => {
      return response;
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: SettingsFormInterface) =>
      ApiService.AnyRequest(UserMacrosMethods.userMacroUpdateGlobal, { ...values }),
    onSuccess: () => {
      scrollToTop();
      handleSuccessNotification(t('Updated !') as string);
      updateElementState.refetch();
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: SettingsFormInterface) => {
    const { ...rest } = values;
    await mutationUpdate.mutateAsync(rest);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('Macros', { ns: 'administration' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <FormWrapper
            isError={updateElementState.isError}
            isLoading={updateElementState.isLoading}>
            <UpdateForm
              handleSubmit={handleSubmit}
              defaultValues={prepareSettingsForEditDto(get(updateElementState, 'data', []))}
              actionLoading={mutationUpdate.isLoading}
            />
          </FormWrapper>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default MacrosPage;
