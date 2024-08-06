import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { SettingsMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { SettingsFormInterface, SettingsInterface } from 'interfaces/api/settings.inferface';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';

export function prepareSettingsForEditDto(item: SettingsInterface) {
  return {
    ok_period: get(item, 'ok_period', ''),
    blink_period: get(item, 'blink_period', ''),

    severity_color_0: `#${get(item, 'severity_color_0', '')}`,
    severity_color_1: `#${get(item, 'severity_color_1', '')}`,
    severity_color_2: `#${get(item, 'severity_color_2', '')}`,
    severity_color_3: `#${get(item, 'severity_color_3', '')}`,
    severity_color_4: `#${get(item, 'severity_color_4', '')}`,
    severity_color_5: `#${get(item, 'severity_color_5', '')}`
  };
}

const StyledPage = styled.div``;

const TriggerDisplayingOptionsPage = () => {
  const { settings, setSettings } = useSettingsStore();

  const { t } = useTranslation();

  const { id } = useParams();

  const updateElementState = useQuery({
    queryKey: ['settings', id],
    queryFn: () => ApiService.AnyRequest(SettingsMethods.settingsGet, { output: 'extend' }),
    select: (response) => {
      return response;
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: SettingsFormInterface) =>
      ApiService.AnyRequest(SettingsMethods.settingsUpdate, { ...values }),
    onSuccess: async () => {
      scrollToTop();
      const { data } = await updateElementState.refetch();
      const updatedSettings = data;
      setSettings({ ...settings, ...updatedSettings });
      handleSuccessNotification(t('Updated !') as string);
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
          <CustomTitle>{t('Trigger displaying options', { ns: 'administration' })}</CustomTitle>
        </Col>
        <Col span={24}>
          <FormWrapper
            isError={updateElementState.isError}
            isLoading={updateElementState.isLoading}>
            <UpdateForm
              handleSubmit={handleSubmit}
              defaultValues={prepareSettingsForEditDto({ ...get(updateElementState, 'data', {}) })}
              actionLoading={mutationUpdate.isLoading}
            />
          </FormWrapper>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default TriggerDisplayingOptionsPage;
