import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { MediaTypeFormInterface } from 'interfaces/api/media-type.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareMediaTypeDto } from 'services/prepare-data/media-type.dto';
import * as yup from 'yup';
import MediaTypeForm from './MediaTypeForm';
import MessageTemplatesForm from './MessageTemplatesForm';
import OptionsForm from './OptionsForm';

const MainForm: React.FC<MainFormInterface<MediaTypeFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    name: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    type: '0',
    smtp_server: 'mail.example.com',
    smtp_port: '25',
    smtp_helo: 'example.com',
    smtp_email: 'sime@example.com',
    smtp_security: '0',
    smtp_authentication: '0',
    content_type: '0',

    gsm_modem: '/dev/ttyS0',

    parameters: [
      {
        name: 'URL',
        value: ''
      },
      {
        name: 'HTTPProxy',
        value: ''
      },
      {
        name: 'To',
        value: '{ALERT.SENDTO}'
      },
      {
        name: 'Subject',
        value: '{ALERT.SUBJECT}'
      },
      {
        name: 'Message',
        value: '{ALERT.MESSAGE}'
      }
    ],
    timeout: '30s',

    maxsessions: '1',
    maxattempts: '3',
    attempt_interval: '10s'
  };

  const methods = useForm<MediaTypeFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<MediaTypeFormInterface> = (values) => {
    handleSubmit(prepareMediaTypeDto(values), handleReset);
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
            <Tabs.TabPane tab={t('Media type', { ns: 'monitoring' })} key="1">
              <MediaTypeForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Message templates', { ns: 'monitoring' })} key="2">
              <MessageTemplatesForm readOnly={readOnly} defaultValues={defaultValues}/>
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Options', { ns: 'monitoring' })} key="3">
              <OptionsForm readOnly={readOnly} />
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
