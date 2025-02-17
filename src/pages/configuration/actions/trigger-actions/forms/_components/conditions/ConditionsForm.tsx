// SubscriptionsForm.tsx
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { OptionInterface } from 'interfaces/common/option.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

interface FormProps {
  onSubmit: (user: any) => void;
  defaultValues?: any;
  readOnly?: boolean;
  onCancel: () => void;
  CONDITION_TYPE_OPTIONS: OptionInterface[];
  HOST_GROUP_OPTIONS: OptionInterface[];
}

const ConditionsForm: React.FC<FormProps> = ({
  defaultValues = {},
  readOnly = false,
  onSubmit,
  onCancel,
  CONDITION_TYPE_OPTIONS,
  HOST_GROUP_OPTIONS
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    type: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    type: '0',
    operator: '0'
  };

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    formState: { errors },
    reset,
    watch,
    handleSubmit
  } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmitHandler: SubmitHandler<any> = (values) => {
    onSubmit(values);
    handleReset();
  };

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues]);

  return (
    <Form
      layout="vertical"
      name="create-form"
      size="large"
      onFinish={handleSubmit(onSubmitHandler)}>
      <FormProvider {...methods}>
        <Row gutter={[20, 20]} style={{ marginTop: '25px' }}>
          <Col span={24}>
            <Form.Item
              label={t('Type', { ns: 'reports' })}
              {...getValidationStatus(errors, 'type')}
              required={false}>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <CustomSelect {...field} options={CONDITION_TYPE_OPTIONS} disabled={readOnly} />
                )}
              />
            </Form.Item>
          </Col>

          {(watch('type') == '0' || watch('type') == '1') && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('Operator', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'operator')}
                  required={false}>
                  <Controller
                    name="operator"
                    control={control}
                    render={({ field }) => (
                      <CustomRadioButtons
                        {...field}
                        options={[
                          {
                            label: t('equals'),
                            value: '0'
                          }
                        ]}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Tag', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'tag')}
                  required={false}>
                  <Controller
                    name="tag"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          {watch('type') == '2' && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('Operator', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'operator')}
                  required={false}>
                  <Controller
                    name="operator"
                    control={control}
                    render={({ field }) => (
                      <CustomRadioButtons
                        {...field}
                        options={[
                          {
                            label: t('equals'),
                            value: '0'
                          },
                          {
                            label: t('does not equal'),
                            value: '1'
                          }
                        ]}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Host group', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'groupid')}
                  required={false}>
                  <Controller
                    name="groupid"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={HOST_GROUP_OPTIONS}
                        mode="multiple"
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          {watch('type') == '3' && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('Old tag name', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'oldtag')}
                  required={false}>
                  <Controller
                    name="oldtag"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Operator', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'operator')}
                  required={false}>
                  <Controller
                    name="operator"
                    control={control}
                    render={({ field }) => (
                      <CustomRadioButtons
                        {...field}
                        options={[
                          {
                            label: t('equals'),
                            value: '0'
                          }
                        ]}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('New tag name', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'newtag')}
                  required={false}>
                  <Controller
                    name="newtag"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          {(watch('type') == '4' || watch('type') == '5') && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('Tag', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'tag')}
                  required={false}>
                  <Controller
                    name="tag"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Operator', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'operator')}
                  required={false}>
                  <Controller
                    name="operator"
                    control={control}
                    render={({ field }) => (
                      <CustomRadioButtons
                        {...field}
                        options={[
                          {
                            label: t('equals'),
                            value: '0'
                          },
                          {
                            label: t('does not equal'),
                            value: '1'
                          },
                          {
                            label: t('contain'),
                            value: '2'
                          },
                          {
                            label: t('does not contain'),
                            value: '3'
                          }
                        ]}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Value', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'value')}
                  required={false}>
                  <Controller
                    name="value"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          <Col span={24}>
            <Form.Item>
              <Flex justify="end" gap={'middle'}>
                <CustomButton
                  htmlType="button"
                  onClick={() => {
                    onCancel();
                    handleReset();
                  }}>
                  {t('Cancel')}
                </CustomButton>
                <CustomButton type="primary" htmlType="submit">
                  {defaultValues ? t('Edit') : t('Add')}
                </CustomButton>
              </Flex>
            </Form.Item>
          </Col>
        </Row>
      </FormProvider>
    </Form>
  );
};

export default ConditionsForm;
