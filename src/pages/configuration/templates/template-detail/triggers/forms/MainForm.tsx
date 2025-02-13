import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { TriggerFormInterface } from 'interfaces/api/trigger.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { prepareTriggerDto } from 'services/prepare-data/trigger.dto';
import * as yup from 'yup';
import TagsForm from './TagsForm';
import TriggerForm from './TriggerForm';

const MainForm: React.FC<MainFormInterface<TriggerFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const { templateid } = useParams();

  const validationSchema = yup.object().shape({
    description: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    priority: '0',
    recovery_mode: '0',
    type: '0',
    correlation_mode: '0',
    status: true,

    tags: [{ tag: '', value: '' }],
    status_codes: '200'
  };

  const methods = useForm<TriggerFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<TriggerFormInterface> = (values) => {
    handleSubmit(prepareTriggerDto({ ...values, templateid: templateid }), handleReset);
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
            <Tabs.TabPane tab={t('Trigger', { ns: 'monitoring' })} key="1">
              <TriggerForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Tags', { ns: 'monitoring' })} key="2">
              <TagsForm readOnly={readOnly} />
            </Tabs.TabPane>
            {/* <Tabs.TabPane tab={t('Preprocessing', { ns: 'monitoring' })} key="3">
              <PreprocessingForm readOnly={readOnly} />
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
