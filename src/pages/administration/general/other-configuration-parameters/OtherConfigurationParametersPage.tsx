import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import { SettingsMethods } from 'api/Methods';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { SettingsFormInterface, SettingsInterface } from 'interfaces/api/settings.inferface';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';

export function prepareSettingsForEditDto(item: SettingsInterface) {
  return {
    ...item,

    snmptrap_logging: get(item, 'snmptrap_logging', '') === '1' ? true : false,
    validate_uri_schemes: get(item, 'validate_uri_schemes', '') === '1' ? true : false,
    iframe_sandboxing_enabled: get(item, 'iframe_sandboxing_enabled', '') === '1' ? true : false
  };
}

const StyledPage = styled.div``;

const OtherConfiguratonParametersPage = () => {
  const { t } = useTranslation();

  const updateElementState = useQuery({
    queryKey: ['settings'],
    queryFn: () =>
      ApiService.AnyRequest(SettingsMethods.settingsGet, {
        output: [
          'discovery_groupid',
          'url',
          'alert_usrgrpid',
          'snmptrap_logging',
          'login_attempts',
          'login_block',
          'validate_uri_schemes',
          'uri_valid_schemes',
          'x_frame_options',
          'iframe_sandboxing_enabled',
          'iframe_sandboxing_exceptions',
          'connect_timeout',
          'socket_timeout',
          'media_type_test_timeout',
          'item_test_timeout',
          'script_timeout',
          'report_test_timeout'
        ]
      }),
    select: (response) => {
      return response;
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: SettingsFormInterface) =>
      ApiService.AnyRequest(SettingsMethods.settingsUpdate, { ...values }),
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
          <CustomTitle>{t('Other configuration parameters', { ns: 'administration' })}</CustomTitle>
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

export default OtherConfiguratonParametersPage;
