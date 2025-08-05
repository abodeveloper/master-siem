import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { UserSettingsFormInterface } from 'interfaces/api/user-settings.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get, isEmpty, size } from 'lodash';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { convertSeverityToBinary } from 'services/prepare-data/user.dto';
import * as yup from 'yup';
import MediaForm from './MediaForm';
import MessagingForm from './MessagingForm';
import UserForm from './UserForm';

export function prepareSettingsDto(item: UserSettingsFormInterface) {
  const password_changed = get(item, 'password_changed', false);
  const password1 = get(item, 'password1');
  const password2 = get(item, 'password2');
  const refresh = get(item, 'refresh');
  const rows_per_page = get(item, 'rows_per_page');

  const medias = get(item, 'medias', []);

  const messages = get(item, 'messages', {});

  const triggers_recovery = get(messages, 'triggers_recovery', false) === true ? '1' : '0';

  const severities_0 = get(messages, 'severities_0', false) === true ? '1' : '0';
  const severities_1 = get(messages, 'severities_1', false) === true ? '1' : '0';
  const severities_2 = get(messages, 'severities_2', false) === true ? '1' : '0';
  const severities_3 = get(messages, 'severities_3', false) === true ? '1' : '0';
  const severities_4 = get(messages, 'severities_4', false) === true ? '1' : '0';
  const severities_5 = get(messages, 'severities_5', false) === true ? '1' : '0';

  const enabled = get(messages, 'enabled', false) === true ? '1' : '0';
  const show_suppressed = get(messages, 'show_suppressed', false) === true ? '1' : '0';

  return {
    ...(password_changed
      ? { password1, password2 }
      : {
          passwd: ''
        }),
    refresh,
    rows_per_page,
    ...(medias && {
      medias: medias.map((item: any) => {
        return {
          mediatypeid: get(item, 'mediatypeid'),
          sendto: get(item, 'sendto'),
          period: get(item, 'period'),
          severity: convertSeverityToBinary(get(item, 'severity')),
          active: item.active === true ? 0 : 1
        };
      })
    }),
    messages: {
      enabled: enabled,
      timeout: get(messages, 'timeout'),
      'triggers.recovery': triggers_recovery,
      'triggers.severities': [
        severities_0,
        severities_1,
        severities_2,
        severities_3,
        severities_4,
        severities_5
      ],
      'sounds.repeat': get(messages, 'sounds_repeat'),
      'sounds.recovery': get(messages, 'sounds_recovery'),
      'sounds.0': get(messages, 'sounds_0'),
      'sounds.1': get(messages, 'sounds_1'),
      'sounds.2': get(messages, 'sounds_2'),
      'sounds.3': get(messages, 'sounds_3'),
      'sounds.4': get(messages, 'sounds_4'),
      'sounds.5': get(messages, 'sounds_5'),
      show_suppressed: show_suppressed
    }
  };
}

const UpdateForm: React.FC<MainFormInterface<UserSettingsFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false
}) => {
  const { t } = useTranslation();

  const navigate = useNavigate();

  const validationSchema = yup.object().shape({
    password_changed: yup.boolean(),

    password1: yup.string().when('password_changed', {
      is: true,
      then: (schema) =>
        schema
          .required(t('Password is required !') as string)
          .min(8, t('Password must be at least 8 characters !') as string),
      otherwise: (schema) => schema.notRequired()
    }),

    password2: yup.string().when('password_changed', {
      is: true,
      then: (schema) =>
        schema
          .required(t('Please confirm your password !') as string)
          .min(8, t('Password must be at least 8 characters !') as string)
          .oneOf([yup.ref('password1') as yup.Ref<string>], t('Passwords must match !') as string),
      otherwise: (schema) => schema.notRequired()
    })
  });

  const resolver = yupResolver(validationSchema);

  const methods = useForm<UserSettingsFormInterface>({
    defaultValues: { ...defaultValues },
    resolver
  });

  const {
    reset,
    control,
    formState: { errors },
    handleSubmit: handleFormSubmit
  } = methods;

  const onSubmit: SubmitHandler<UserSettingsFormInterface> = (values) => {
    handleSubmit(prepareSettingsDto(values));
  };

  useEffect(() => {
    console.log('default', defaultValues);
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  return (
    <Form
      layout="vertical"
      className="update-form"
      name="update-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <CustomTabs>
          <Tabs.TabPane tab={t('User')} key="1">
            <UserForm readOnly={readOnly} />
          </Tabs.TabPane>

          <Tabs.TabPane
            tab={
              <>
                {t('Media')}
                {!isEmpty(get(defaultValues, 'medias', [])) &&
                  ` ${size(get(defaultValues, 'medias', []))}`}
              </>
            }
            key="2">
            <MediaForm readOnly={readOnly} />
          </Tabs.TabPane>
          <Tabs.TabPane tab={t('Meesaging')} key="3">
            <MessagingForm readOnly={readOnly} />
          </Tabs.TabPane>
        </CustomTabs>
        {!readOnly && (
          <Form.Item>
            <Flex align="center" justify="end" gap="16px">
              <CustomButton htmlType="button" onClick={() => navigate('/monitoring/dashboard')}>
                {t('Cancel')}
              </CustomButton>
              <CustomButton
                type="primary"
                htmlType="submit"
                loading={actionLoading}
                disabled={actionLoading}>
                {t('Update')}
              </CustomButton>
            </Flex>
          </Form.Item>
        )}
      </FormProvider>
    </Form>
  );
};

export default UpdateForm;
