import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { ProxyFormInterface } from 'interfaces/api/proxy.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareProxyDto } from 'services/prepare-data/proxy.dto';
import * as yup from 'yup';
import EncyriptionForm from './EncryptionForm';
import ProxyForm from './ProxyForm';

const MainForm: React.FC<MainFormInterface<ProxyFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    host: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    status: '5',
    tls_connect: '1',
    tls_accept: '1',
    interface: {
      useip: '1',
    }
  };

  const methods = useForm<ProxyFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<ProxyFormInterface> = (values) => {
    handleSubmit(prepareProxyDto(values), handleReset);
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
            <Tabs.TabPane tab={t('Proxy', { ns: 'monitoring' })} key="1">
              <ProxyForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Encryption', { ns: 'monitoring' })} key="2">
              <EncyriptionForm readOnly={readOnly} />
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
