// SubscriptionsForm.tsx
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { OptionInterface } from 'interfaces/common/option.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

interface SubscriptionsFormProps {
  onSubmit: (user: any) => void;
  defaultValues?: any;
  readOnly?: boolean;
  onCancel: () => void;
  CHECK_TYPE_OPTIONS: OptionInterface[];
}

const ChecksForm: React.FC<SubscriptionsFormProps> = ({
  defaultValues = {},
  readOnly = false,
  onSubmit,
  onCancel,
  CHECK_TYPE_OPTIONS
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    type: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    ports: '0',
    snmpv3_securitylevel: '0'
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

  const SECURITY_LEVELS = [
    {
      label: 'noAuthNoPriv',
      value: '0'
    },
    {
      label: 'authNoPriv',
      value: '1'
    },
    {
      label: 'authPriv',
      value: '2'
    }
  ];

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
              label={t('Check type', { ns: 'reports' })}
              {...getValidationStatus(errors, 'type')}
              required={false}>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <CustomSelect {...field} options={CHECK_TYPE_OPTIONS} disabled={readOnly} />
                )}
              />
            </Form.Item>
          </Col>

          {watch('type') !== '12' && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('Port range', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'ports')}
                  required={true}>
                  <Controller
                    name="ports"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          {(watch('type') == '10' || watch('type') == '11') && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('SNMP community', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'snmp_community')}
                  required={true}>
                  <Controller
                    name="snmp_community"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('SNMP OID', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'key_')}
                  required={true}>
                  <Controller
                    name="key_"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          {watch('type') == '13' && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('SNMP OID', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'key_')}
                  required={true}>
                  <Controller
                    name="key_"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Context name', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'snmpv3_contextname')}
                  required={false}>
                  <Controller
                    name="snmpv3_contextname"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Security name', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'snmpv3_securityname')}
                  required={false}>
                  <Controller
                    name="snmpv3_securityname"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Security level', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'snmpv3_securitylevel')}>
                  <Controller
                    name={`snmpv3_securitylevel`}
                    control={control}
                    render={({ field }) => (
                      <CustomSelect {...field} options={SECURITY_LEVELS} showSearch={false} />
                    )}
                  />
                </Form.Item>
              </Col>

              {watch('snmpv3_securitylevel') == '1' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Authentication protocol', {
                        ns: 'reports'
                      })}
                      {...getValidationStatus(errors, 'snmpv3_authprotocol')}>
                      <Controller
                        name={`snmpv3_authprotocol`}
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              { label: 'MD5', value: '0' },
                              { label: 'SHA1', value: '1' },
                              { label: 'SHA224', value: '2' },
                              { label: 'SHA256', value: '3' },
                              { label: 'SHA384', value: '4' },
                              { label: 'SHA512', value: '5' }
                            ]}
                            showSearch={false}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      label={t('Authentication passphrase', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'snmpv3_authpassphrase')}
                      required={false}>
                      <Controller
                        name="snmpv3_authpassphrase"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('snmpv3_securitylevel') == '2' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Authentication protocol', {
                        ns: 'reports'
                      })}
                      {...getValidationStatus(errors, 'snmpv3_authprotocol')}>
                      <Controller
                        name={`snmpv3_authprotocol`}
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              { label: 'MD5', value: '0' },
                              { label: 'SHA1', value: '1' },
                              { label: 'SHA224', value: '2' },
                              { label: 'SHA256', value: '3' },
                              { label: 'SHA384', value: '4' },
                              { label: 'SHA512', value: '5' }
                            ]}
                            showSearch={false}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      label={t('Authentication passphrase', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'snmpv3_authpassphrase')}
                      required={false}>
                      <Controller
                        name="snmpv3_authpassphrase"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      label={t('Privacy protocol', {
                        ns: 'reports'
                      })}
                      {...getValidationStatus(errors, 'snmpv3_privprotocol')}>
                      <Controller
                        name={`snmpv3_privprotocol`}
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              { label: 'DES', value: '0' },
                              { label: 'AES128', value: '1' },
                              { label: 'AES192', value: '2' },
                              { label: 'AES256', value: '3' },
                              { label: 'AES192C', value: '4' },
                              { label: 'AES256C', value: '5' }
                            ]}
                            showSearch={false}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={24}>
                    <Form.Item
                      label={t('Privacy passphrase', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'snmpv3_privpassphrase')}
                      required={true}>
                      <Controller
                        name="snmpv3_privpassphrase"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}
            </>
          )}

          {watch('type') == '9' && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('Key', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'key_')}
                  required={true}>
                  <Controller
                    name="key_"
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

export default ChecksForm;
