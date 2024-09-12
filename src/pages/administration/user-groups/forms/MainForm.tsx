import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { UserGroupFormInterface } from 'interfaces/api/user-group.interface';
import { UserFormInterface } from 'interfaces/api/user.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareUserGroupDto } from 'services/prepare-data/user-group.dto';
import * as yup from 'yup';
import PermissionsForm from './PermissionsForm';
import UserGroupForm from './UserGroupForm';

const MainForm: React.FC<MainFormInterface<UserGroupFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    name: yup.string().required(t('Password is required !') as string)
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    users_status: true
  };

  const methods = useForm<UserGroupFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({ interfaces: [] });
  };

  const onSubmit: SubmitHandler<UserGroupFormInterface> = (values) => {
    handleSubmit(prepareUserGroupDto(values), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [defaultValues]);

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
            <Tabs.TabPane tab={t('User group', { ns: 'administration' })} key="1">
              <UserGroupForm readOnly={readOnly} />
            </Tabs.TabPane>

            {/* <Tabs.TabPane tab={t('Permissions', { ns: 'administration' })} key="3">
              <PermissionsForm readOnly={readOnly} />
            </Tabs.TabPane> */}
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
