import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { HostFormInterface } from 'interfaces/api/host.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect, useState } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareHostDto } from 'services/prepare-data/host.dto';
import * as yup from 'yup';
import HostForm from './HostForm';
import IpmiForm from './IpmiForm';
import InventoryForm from './InventoryForm';
import EncyriptionForm from './EncryptionForm';
import TagsForm from './TagsForm';
import MacrosForm from './MacrosForm';
import { get, isEmpty, size } from 'lodash';

const MainForm: React.FC<MainFormInterface<HostFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    host: yup.string().required('Field is required !'),
    groups: yup.array().of(yup.string()).required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    status: 1,
    inventory_mode: '-1',
    tls_connect: '1',
    tls_accept: '1',
    // tags: [{ tag: '', value: '' }],
    show_inherited_macros: '0'
    // macros: [{}]
  };

  const methods = useForm<HostFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({ interfaces: [] });
  };

  const onSubmit: SubmitHandler<HostFormInterface> = (values) => {
    console.log(values);
    handleSubmit(prepareHostDto(values), handleReset);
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
            <Tabs.TabPane tab={t('Host', { ns: 'monitoring' })} key="1">
              <HostForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('IPMI', { ns: 'monitoring' })} key="2">
              <IpmiForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane
              tab={
                <>
                  {t('Tags', { ns: 'monitoring' })}
                  {!isEmpty(get(defaultValues, 'tags', [])) &&
                    ` ${size(get(defaultValues, 'tags', []))}`}
                </>
              }
              key="3">
              <TagsForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane
              tab={
                <>
                  {t('Macros', { ns: 'monitoring' })}
                  {!isEmpty(get(defaultValues, 'macros', [])) &&
                    ` ${size(get(defaultValues, 'macros', []))}`}
                </>
              }
              key="4">
              <MacrosForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Inventory', { ns: 'monitoring' })} key="5">
              <InventoryForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Encryption', { ns: 'monitoring' })} key="6">
              <EncyriptionForm readOnly={readOnly} />
            </Tabs.TabPane>
            {/* <Tabs.TabPane tab={t('Value mapping', { ns: 'monitoring' })} key="7">
              Value mapping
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
