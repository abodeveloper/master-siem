import { yupResolver } from '@hookform/resolvers/yup';
import { Flex, Form, Tabs } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import { TemplateFormInterface } from 'interfaces/api/template.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get, isEmpty, size } from 'lodash';
import React, { useEffect } from 'react';
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareTemplateDto } from 'services/prepare-data/template.dto';
import * as yup from 'yup';
import MacrosForm from './MacrosForm';
import TagsForm from './TagsForm';
import TemplateForm from './TemplateForm';

const MainForm: React.FC<MainFormInterface<TemplateFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({});

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    show_inherited_macros: '0'
  };

  const methods = useForm<TemplateFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const { reset, handleSubmit: handleFormSubmit } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<TemplateFormInterface> = (values) => {
    handleSubmit(prepareTemplateDto(values), handleReset);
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
            <Tabs.TabPane tab={t('Template', { ns: 'configuration' })} key="1">
              <TemplateForm readOnly={readOnly} />
            </Tabs.TabPane>
            <Tabs.TabPane
              tab={
                <>
                  {t('Tags', { ns: 'configuration' })}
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
                  {t('Macros', { ns: 'configuration' })}
                  {!isEmpty(get(defaultValues, 'macros', [])) &&
                    ` ${size(get(defaultValues, 'macros', []))}`}
                </>
              }
              key="4">
              <MacrosForm readOnly={readOnly} />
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
