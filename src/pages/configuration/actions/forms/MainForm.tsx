import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { ActionFormInterface } from 'interfaces/api/action.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareActionDto } from 'services/prepare-data/action.dto';
import * as yup from 'yup';
import ActionForm from './ActionForm';
import OperationsForm from './OperationsForm';
import { useParams } from 'react-router-dom';

const MainForm: React.FC<MainFormInterface<ActionFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();
  const { eventsource } = useParams();

  const validationSchema = yup.object().shape({
    name: yup.string().required('Field is required !'),
    operations: yup
      .array()
      .min(1, t('At least one operation must exist.') as string)
      .required(t('At least one operation must exist.') as string)
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    evaltype: '0',
    esc_period: '1h',
    status: true,
    pause_suppressed: true,
    notify_if_canceled: true
  };

  const methods = useForm<ActionFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<ActionFormInterface> = (values) => {
    handleSubmit(prepareActionDto({ ...values, eventsource }), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [JSON.stringify(defaultValues)]);

  return (
    <Form layout="vertical" name="create-form" size="large" onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <CustomTabs>
            <Tabs.TabPane tab={t('Action', { ns: 'monitoring' })} key="1">
              <ActionForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Operations', { ns: 'monitoring' })} key="2">
              <OperationsForm readOnly={readOnly} />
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
