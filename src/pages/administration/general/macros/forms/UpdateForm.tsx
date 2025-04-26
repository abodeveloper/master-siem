import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row, Space } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomPasswordInput from 'components/form-elements/custom-password-input/CustomPasswordInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { MacrosFormInterface } from 'interfaces/api/macros.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatusForArray } from 'utils/helper';
import * as yup from 'yup';

export function prepareSettingsDto(item: MacrosFormInterface) {
  return [...get(item, 'macros', [])];
}

const UpdateForm: React.FC<MainFormInterface<MacrosFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({});

  const resolver = yupResolver(validationSchema);

  const methods = useForm<MacrosFormInterface>({
    defaultValues: { ...defaultValues },
    resolver
  });

  const {
    reset,
    control,
    watch,
    formState: { errors },
    handleSubmit: handleFormSubmit
  } = methods;

  const {
    fields: macroFields,
    append: appendMacro,
    remove: removeMacro
  } = useFieldArray({
    control,
    name: 'macros'
  });

  const onSubmit: SubmitHandler<MacrosFormInterface> = (values) => {
    handleSubmit(prepareSettingsDto(values));
  };

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);  

  const VALUE_TYPES = [
    {
      label: t('Text'),
      value: '0'
    },
    {
      label: t('Secret text'),
      value: '1'
    },
    {
      label: t('Vault secret'),
      value: '2'
    }
  ];

  return (
    <Form
      layout="vertical"
      className="update-form"
      name="update-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <Row gutter={[20, 20]}>
            <Col span={16}>
              <Flex vertical gap={'large'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>{t('Macro')}</Col>
                  <Col span={6}>{t('Value')}</Col>
                  <Col span={6}>{t('Description')}</Col>
                  <Col span={6}>{t('Action')}</Col>
                </Row>
                <Row gutter={[20, 20]}>
                  {macroFields.map((item, index) => {
                    return (
                      <React.Fragment key={`${JSON.stringify(item)}`}>
                        <Col span={6}>
                          <Form.Item
                            {...getValidationStatusForArray(errors, 'macros', index, 'macro')}
                            required={true}>
                            <Controller
                              name={`macros.${index}.macro`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('{$MACRO}', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={6}>
                          <Form.Item
                            {...getValidationStatusForArray(errors, 'macros', index, 'value')}
                            required={true}>
                            <Space.Compact block>
                              {watch(`macros.${index}.type`) === '1' ? (
                                <>
                                  <Controller
                                    name={`macros.${index}.value`}
                                    control={control}
                                    render={({ field }) => (
                                      <>
                                        <CustomPasswordInput
                                          {...field}
                                          prefix={null}
                                          visibilityToggle={false}
                                          placeholder={t('value', { ns: 'administration' })}
                                          disabled={readOnly}
                                        />
                                      </>
                                    )}
                                  />
                                </>
                              ) : (
                                <>
                                  <Controller
                                    name={`macros.${index}.value`}
                                    control={control}
                                    render={({ field }) => (
                                      <>
                                        <CustomInput
                                          {...field}
                                          placeholder={t('value', { ns: 'administration' })}
                                          disabled={readOnly}
                                        />
                                      </>
                                    )}
                                  />
                                </>
                              )}
                              <Controller
                                name={`macros.${index}.type`}
                                control={control}
                                render={({ field }) => (
                                  <CustomSelect
                                    {...field}
                                    style={{ width: '160px' }}
                                    options={VALUE_TYPES}
                                    disabled={readOnly}
                                    allowClear={false}
                                  />
                                )}
                              />
                            </Space.Compact>
                          </Form.Item>
                        </Col>
                        <Col span={6}>
                          <Form.Item
                            {...getValidationStatusForArray(errors, 'macros', index, 'description')}
                            required={true}>
                            <Controller
                              name={`macros.${index}.description`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('description', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={6}>
                          <Flex align="center" style={{ height: '100%' }}>
                            <CustomButton
                              danger
                              size="small"
                              onClick={() => removeMacro(index)}
                              disabled={readOnly}>
                              {t('Remove')}
                            </CustomButton>
                          </Flex>
                        </Col>
                      </React.Fragment>
                    );
                  })}
                  <Col span={24}>
                    <CustomButton
                      type="primary"
                      size="small"
                      onClick={() =>
                        appendMacro({ macro: '', value: '', type: '0', description: '' })
                      }
                      disabled={readOnly}>
                      {t('Add')}
                    </CustomButton>
                  </Col>
                </Row>
              </Flex>
            </Col>
          </Row>
          {!readOnly && (
            <Form.Item>
              <Flex align="center" justify="end" gap="16px">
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
        </Flex>
      </FormProvider>
    </Form>
  );
};

export default UpdateForm;
