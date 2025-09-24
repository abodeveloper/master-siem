import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { SettingsMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { SettingsFormInterface } from 'interfaces/api/settings.inferface';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import useSettingsStore from 'store/useSettingsStore';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';

export function prepareSettingsForEditDto(item: SettingsFormInterface) {
  return {
    default_lang: get(item, 'default_lang', 'en'),
    default_theme: get(item, 'default_theme', ''),
    default_timezone: get(item, 'default_timezone', ''),
    work_period: get(item, 'work_period', ''),
    history_period: get(item, 'history_period', ''),
    period_default: get(item, 'period_default', ''),
    max_period: get(item, 'max_period', ''),
    server_check_interval: get(item, 'server_check_interval', '') === '10' ? true : false,
    show_technical_errors: get(item, 'show_technical_errors', '') === '1' ? true : false
  };
}

const StyledPage = styled.div``;

const mapApiLangToI18n = (apiLang: string): string => {
  console.log(`API language received: ${apiLang}`); // Debug API lang
  switch (apiLang) {
    case 'en_US':
      return 'en';
    case 'ru_RU':
      return 'ru';
    case 'bg_BG':
      return 'uz';
    default:
      console.warn(`Unknown API language: ${apiLang}, falling back to 'en'`);
      return 'en';
  }
};

const GuiPage = () => {
  const { settings, setSettings } = useSettingsStore();
  const { t, i18n } = useTranslation();
  const { id } = useParams();

  const changeLanguage = async (lang: string) => {
    try {
      await i18n.changeLanguage(lang);
      console.log(`Language changed to: ${lang}, Current language: ${i18n.language}`);
    } catch (error) {
      console.error(`Failed to change language to ${lang}:`, error);
    }
  };

  const updateElementState = useQuery({
    queryKey: ['settings', id],
    queryFn: () => ApiService.AnyRequest(SettingsMethods.settingsGet, { output: 'extend' }),
    select: (response) => response,
    onSuccess: (data) => {
      const apiLang = get(data, 'default_lang', 'en');
      const newLang = mapApiLangToI18n(apiLang);
      changeLanguage(newLang); // Set initial language from API
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: SettingsFormInterface) =>
      ApiService.AnyRequest(SettingsMethods.settingsUpdate, {
        ...values
      }),
    onSuccess: async () => {
      scrollToTop();
      const { data } = await updateElementState.refetch();
      const updatedSettings = data;
      setSettings({ ...settings, ...updatedSettings });
      const apiLang = get(updatedSettings, 'default_lang', 'en');
      const newLang = mapApiLangToI18n(apiLang);
      await changeLanguage(newLang);
      handleSuccessNotification(t('Updated !') as string);
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: SettingsFormInterface) => {
    await mutationUpdate.mutateAsync(values);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>{t('GUI')}</CustomTitle>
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

export default GuiPage;
