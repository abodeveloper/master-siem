import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { UserFormInterface } from 'interfaces/api/user.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareUserDto } from 'services/prepare-data/user.dto';
import * as yup from 'yup';
import PermissionsForm from './PermissionsForm';
import UserForm from './UserForm';
import MediaForm from './MediaForm';
import { get, isEmpty, size } from 'lodash';

const MainForm: React.FC<MainFormInterface<UserFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  // const validationSchema = yup.object().shape({
  //   passwd: yup.string().required(t('Password is required !') as string),
  //   passwd2: yup
  //     .string()
  //     .oneOf([yup.ref('passwd'), null], t('Passwords must match !'))
  //     .required(t('Re-enter the password !') as string)
  // });

  const validationSchema = yup.object().shape({
    passwd: yup.string().when([], {
      is: () => !updateButtons, // update bo'lsa required emas
      then: (schema) => schema.required(t('Password is required !') as string),
      otherwise: (schema) => schema.notRequired()
    }),
    passwd2: yup.string().when('passwd', {
      is: (passwd) => !!passwd, // Faqat passwd kiritilsa tekshiriladi
      then: (schema) =>
        schema
          .oneOf([yup.ref('passwd'), null], t('Passwords must match !'))
          .required(t('Re-enter the password !') as string),
      otherwise: (schema) => schema.notRequired()
    })
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    autologout_status: false,
    autologout: '15m',
    refresh: '30s',
    rows_per_page: '50'
  };

  const methods = useForm<UserFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({ interfaces: [] });
  };

  const onSubmit: SubmitHandler<UserFormInterface> = (values) => {
    handleSubmit(prepareUserDto(values), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [JSON.stringify(defaultValues)]);

  return (
    <Form
      layout="vertical"
      className="create-form"
      name="create-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <CustomTabs>
            <Tabs.TabPane tab={t('User', { ns: 'administration' })} key="1">
              <UserForm readOnly={readOnly} />
            </Tabs.TabPane>

            <Tabs.TabPane
              tab={
                <>
                  {t('Media', { ns: 'administration' })}
                  {!isEmpty(get(defaultValues, 'medias', [])) &&
                    ` ${size(get(defaultValues, 'medias', []))}`}
                </>
              }
              key="2">
              <MediaForm readOnly={readOnly} />
            </Tabs.TabPane>

            <Tabs.TabPane tab={t('Permissions', { ns: 'administration' })} key="3">
              <PermissionsForm readOnly={readOnly} />
            </Tabs.TabPane>
          </CustomTabs>
          {!readOnly && (
            <Form.Item>
              <Flex align="center" justify="end" gap="16px">
                {!isClone && updateButtons ? (
                  <>{updateButtons}</>
                ) : (
                  <>
                    <CustomButton htmlType="button" onClick={handleReset}>
                      {t('Reset')}
                    </CustomButton>
                    <CustomButton
                      type="primary"
                      htmlType="submit"
                      loading={actionLoading}
                      disabled={actionLoading}>
                      {t('Add')}
                    </CustomButton>
                  </>
                )}
              </Flex>
            </Form.Item>
          )}
        </Flex>
      </FormProvider>
    </Form>
  );
};

export default MainForm;
