import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { ItemFormInterface } from 'interfaces/api/item.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { prepareItemDto } from 'services/prepare-data/item.dto';
import * as yup from 'yup';
import ItemForm from './ItemForm';
import PreprocessingForm from './PreprocessingForm';
import TagsForm from './TagsForm';

const MainForm: React.FC<MainFormInterface<ItemFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const { hostid } = useParams();

  const validationSchema = yup.object().shape({
    name: yup.string().required('Field is required !'),
    type: yup.string().required('Field is required !'),
    value_type: yup.string().required('Field is required !'),
    key_: yup.string().required('Field is required !'),
    interfaceid: yup.string().when('type', {
      is: (type: string) => ['0', '3', '20', '12', '13', '14', '16'].includes(type),
      then: (schema) => schema.required('Field is required !'),
      otherwise: (schema) => schema.notRequired()
    })
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    value_type: '0',
    history_type: '0',
    trends_type: '0',
    delay: '1m',
    history: '90d',
    trends: '365d',
    status: true,

    authtype: '0',
    jmx_endpoint: 'service:jmx:rmi:///jndi/rmi://{HOST.CONN}:{HOST.PORT}/jmxrmi',
    timeout: '3s',
    request_method: '0',
    post_type: '0',
    parameters: [{ name: '', value: '' }],
    query_fields: [{ name: '', value: '' }],
    headers: [{ name: '', value: '' }],
    tags: [{ tag: '', value: '' }],
    // preprocessing: [{ type: '21', error_handler: '1', param1: 'return value * 100' }],
    status_codes: '200',
    follow_redirects: true,
    retrieve_mode: '0',
    inventory_link: '0'
  };

  const methods = useForm<ItemFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<ItemFormInterface> = (values) => {
    handleSubmit(prepareItemDto({ ...values, hostid: hostid }), handleReset);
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
            <Tabs.TabPane tab={t('Item')} key="1">
              <ItemForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Tags')} key="2">
              <TagsForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Preprocessing')} key="3">
              <PreprocessingForm readOnly={readOnly} />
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
