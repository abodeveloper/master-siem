import { Col, Row } from 'antd';
import ApiService from 'api/ApiService';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import FormWrapper from 'components/molecules/form-wrapper/FormWrapper';
import { UserSettingsFormInterface } from 'interfaces/api/user-settings.interface';
import { get } from 'lodash';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import useUserSettingsStore from 'store/useUserSettingsStore';
import styled from 'styled-components';
import { handleSuccessNotification, scrollToTop } from 'utils/helper';
import UpdateForm from './forms/UpdateForm';
import { useNavigate } from 'react-router-dom';
import useUserStore from 'store/useUserStore';

export function prepareSettingsForEditDto(item: UserSettingsFormInterface) {
  const refresh = get(item, 'refresh');
  const rows_per_page = get(item, 'rows_per_page');

  const medias = get(item, 'medias', []);
  const messages = get(item, 'messages', {});

  const severities = get(messages, 'triggers.severities');

  return {
    refresh,
    rows_per_page,
    medias,
    messages: {
      enabled: get(messages, 'enabled', '0') === '1',
      show_suppressed: get(messages, 'show_suppressed', '0') === '1',
      timeout: get(messages, 'timeout', 0),
      sounds_repeat: get(messages, 'sounds.repeat'),

      sounds_recovery: get(messages, 'sounds.recovery'),
      triggers_recovery: get(messages, 'triggers.recovery') === '1',

      severities_0: get(severities, '[0]') === '1',
      severities_1: get(severities, '[1]') === '1',
      severities_2: get(severities, '[2]') === '1',
      severities_3: get(severities, '[3]') === '1',
      severities_4: get(severities, '[4]') === '1',
      severities_5: get(severities, '[5]') === '1',

      sounds_0: get(messages, 'sounds.0'),
      sounds_1: get(messages, 'sounds.1'),
      sounds_2: get(messages, 'sounds.2'),
      sounds_3: get(messages, 'sounds.3'),
      sounds_4: get(messages, 'sounds.4'),
      sounds_5: get(messages, 'sounds.5')
    }
  };
}

const StyledPage = styled.div``;

const ProfilePage = () => {
  const { userSettings, setUserSettings } = useUserSettingsStore();

  const { t } = useTranslation();

  const navigate = useNavigate();

  const { me } = useUserStore();

  const updateElementState = useQuery({
    queryKey: ['user-profile'],
    queryFn: () => ApiService.AnyRequest('userprofile.edit', { output: 'extend' }),
    select: (response) => {
      return response;
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: UserSettingsFormInterface) =>
      ApiService.AnyRequest('userprofile.update', { ...values }),
    onSuccess: async () => {
      scrollToTop();
      const { data } = await updateElementState.refetch();
      const updatedSettings = data;
      setUserSettings({ ...userSettings, ...updatedSettings });
      handleSuccessNotification(t('Updated !') as string);
      navigate('/monitoring/dashboard');
      window.location.reload();
    },
    onError: (error: unknown) => {
      scrollToTop();
      console.error(error);
    }
  });

  const handleSubmit = async (values: UserSettingsFormInterface) => {
    const { ...rest } = values;
    await mutationUpdate.mutateAsync(rest);
  };

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <CustomTitle>
            {t('Profile page')} ({get(me, 'name', '')} {get(me, 'surname', '')})
          </CustomTitle>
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

export default ProfilePage;
