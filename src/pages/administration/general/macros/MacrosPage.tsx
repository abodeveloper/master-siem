import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { UserMacrosMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { MacrosFormInterface } from 'interfaces/api/macros.interface';
import { get, isEmpty } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';

export function prepareSettingsForEditDto(item: MacrosFormInterface[]) {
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
    mutationFn: (values: MacrosFormInterface) =>
      ApiService.AnyRequest(UserMacrosMethods.userMacroUpdateGlobal, { ...values }),
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const mutationCreate = useMutation({
    mutationFn: (values: MacrosFormInterface) =>
      ApiService.AnyRequest(UserMacrosMethods.userMacroCreateGlobal, { ...values }),
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const mutationDelete = useMutation({
    mutationFn: (values: MacrosFormInterface) =>
      ApiService.AnyRequest(UserMacrosMethods.userMacroDeleteGlobal, { ...values }),
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: MacrosFormInterface) => {
    const elements = get(updateElementState, 'data', []) as MacrosFormInterface[];

    const deleteElements = elements
      ?.filter(
        (element: any) => !values.some((item: any) => item.globalmacroid === element.globalmacroid)
      )
      ?.map((item: any) => item.globalmacroid);
    const updateElements = await values.filter((item: any) => item.globalmacroid != null);
    const createElements = await values.filter((item: any) => item.globalmacroid == null);

    try {
      if (!isEmpty(updateElements)) {
        await mutationUpdate.mutateAsync(updateElements);
      }
      if (!isEmpty(createElements)) {
        await mutationCreate.mutateAsync(createElements);
      }
      if (!isEmpty(deleteElements)) {
        await mutationDelete.mutateAsync(deleteElements);
      }
      await updateElementState.refetch();
      handleSuccessNotification(t('Updated !') as string);
    } catch (error) {}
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
              defaultValues={prepareSettingsForEditDto(
                get(updateElementState, 'data', []) as MacrosFormInterface[]
              )}
              actionLoading={mutationUpdate.isLoading}
            />
          </FormWrapper>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default MacrosPage;
