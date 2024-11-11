import { Card, Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import React from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const MediaTypeForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const {
    fields: execParamsFields,
    append: appendScriptParametres,
    remove: removeScriptParameter
  } = useFieldArray({
    control,
    name: 'exec_params'
  });

   const {
     fields: parameterFields,
     append: appendParametres,
     remove: removeParameter
   } = useFieldArray({
     control,
     name: 'parameters'
   });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Name', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'name')}
                required={true}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Type', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'type')}
                required={false}>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        {
                          label: t('Email', { ns: 'administration' }),
                          value: '0'
                        },
                        {
                          label: t('Script', { ns: 'administration' }),
                          value: '1'
                        },
                        {
                          label: t('SMS', { ns: 'administration' }),
                          value: '2'
                        },
                        {
                          label: t('Webhook', { ns: 'administration' }),
                          value: '4'
                        }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {watch('type') == '0' && (
          <Col span={24}>
            <Flex vertical gap="20px">
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('SMTP server', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'smtp_server')}
                    required={true}>
                    <Controller
                      name="smtp_server"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('SMTP server port', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'smtp_port')}
                    required={false}>
                    <Controller
                      name="smtp_port"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('SMTP helo', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'smtp_helo')}
                    required={true}>
                    <Controller
                      name="smtp_helo"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('SMTP email', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'smtp_email')}
                    required={true}>
                    <Controller
                      name="smtp_email"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Connection security', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'smtp_security')}
                    required={false}>
                    <Controller
                      name="smtp_security"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('None', { ns: 'administration' }),
                              value: '0'
                            },
                            {
                              label: t('STARTTLS', { ns: 'administration' }),
                              value: '1'
                            },
                            {
                              label: t('SSL/TLS', { ns: 'administration' }),
                              value: '2'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
              {watch('smtp_security') !== '0' && (
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('SSL verify peer', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'smtp_verify_peer')}
                      required={false}>
                      <Controller
                        name="smtp_verify_peer"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('SSL verify host', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'smtp_verify_host')}
                      required={false}>
                      <Controller
                        name="smtp_verify_host"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              )}
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Authentication', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'smtp_authentication')}
                    required={false}>
                    <Controller
                      name="smtp_authentication"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('None', { ns: 'administration' }),
                              value: '0'
                            },
                            {
                              label: t('Normal password', { ns: 'administration' }),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
              {watch('smtp_authentication') !== '0' && (
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Username', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'username')}
                      required={false}>
                      <Controller
                        name="username"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Password', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'passwd')}
                      required={false}>
                      <Controller
                        name="passwd"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              )}
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Message format', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'content_type')}
                    required={false}>
                    <Controller
                      name="content_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Plain text', { ns: 'administration' }),
                              value: '0'
                            },
                            {
                              label: t('HTML', { ns: 'administration' }),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Flex>
          </Col>
        )}

        {watch('type') == '2' && (
          <Col span={24}>
            <Flex vertical gap="20px">
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('GSM modem', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'gsm_modem')}
                    required={true}>
                    <Controller
                      name="gsm_modem"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Flex>
          </Col>
        )}

        {watch('type') == '1' && (
          <Col span={24}>
            <Flex vertical gap="20px">
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Script name', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'script')}
                    required={true}>
                    <Controller
                      name="script"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Card>
                    <Form.Item
                      label={t('Script parameters', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'exec_params')}
                      required={false}>
                      <Row gutter={[20, 20]}>
                        {execParamsFields.map((item, index) => {
                          return (
                            <React.Fragment key={`${JSON.stringify(item)}`}>
                              <Col span={20}>
                                <Form.Item
                                  {...getValidationStatusForArray(
                                    errors,
                                    'exec_params',
                                    index,
                                    'parameter'
                                  )}
                                  required={true}>
                                  <Controller
                                    name={`exec_params.${index}.parameter`}
                                    control={control}
                                    render={({ field }) => (
                                      <CustomInput
                                        {...field}
                                        placeholder={t('Parameter', { ns: 'monitoring' })}
                                        disabled={readOnly}
                                      />
                                    )}
                                  />
                                </Form.Item>
                              </Col>
                              <Col span={4}>
                                <Flex align="center" style={{ height: '100%' }}>
                                  <CustomButton
                                    danger
                                    size="small"
                                    onClick={() => removeScriptParameter(index)}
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
                            onClick={() => appendScriptParametres({ parameter: '' })}
                            disabled={readOnly}>
                            {t('Add')}
                          </CustomButton>
                        </Col>
                      </Row>
                    </Form.Item>
                  </Card>
                </Col>
              </Row>
            </Flex>
          </Col>
        )}

        {watch('type') == '4' && (
          <Col span={24}>
            <Flex vertical gap="20px">
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Card>
                    <Form.Item
                      label={t('Parameters', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'parameters')}
                      required={false}>
                      <Row gutter={[20, 20]}>
                        {parameterFields.map((item, index) => {
                          return (
                            <React.Fragment key={`${JSON.stringify(item)}`}>
                              <Col span={10}>
                                <Form.Item
                                  {...getValidationStatusForArray(
                                    errors,
                                    'parameters',
                                    index,
                                    'name'
                                  )}
                                  required={true}>
                                  <Controller
                                    name={`parameters.${index}.name`}
                                    control={control}
                                    render={({ field }) => (
                                      <CustomInput
                                        {...field}
                                        placeholder={t('Name', { ns: 'monitoring' })}
                                        disabled={readOnly}
                                      />
                                    )}
                                  />
                                </Form.Item>
                              </Col>
                              <Col span={10}>
                                <Form.Item
                                  {...getValidationStatusForArray(
                                    errors,
                                    'parameters',
                                    index,
                                    'value'
                                  )}
                                  required={true}>
                                  <Controller
                                    name={`parameters.${index}.value`}
                                    control={control}
                                    render={({ field }) => (
                                      <CustomInput
                                        {...field}
                                        placeholder={t('value', { ns: 'monitoring' })}
                                        disabled={readOnly}
                                      />
                                    )}
                                  />
                                </Form.Item>
                              </Col>
                              <Col span={4}>
                                <Flex align="center" style={{ height: '100%' }}>
                                  <CustomButton
                                    danger
                                    size="small"
                                    onClick={() => removeParameter(index)}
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
                            onClick={() => appendParametres({ name: '', value: '' })}
                            disabled={readOnly}>
                            {t('Add')}
                          </CustomButton>
                        </Col>
                      </Row>
                    </Form.Item>
                  </Card>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Script', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'script')}
                    required={true}>
                    <Controller
                      name="script"
                      control={control}
                      render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Timeout', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'timeout')}
                    required={true}>
                    <Controller
                      name="timeout"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Process tags', { ns: 'administration' })}
                    {...getValidationStatus(errors, 'process_tags')}
                    required={false}>
                    <Controller
                      name="process_tags"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Include event menu entry', { ns: 'administration' })}
                    {...getValidationStatus(errors, 'show_event_menu')}
                    required={false}>
                    <Controller
                      name="show_event_menu"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Menu entry name', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'event_menu_name')}
                    required={true}>
                    <Controller
                      name="event_menu_name"
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          disabled={readOnly || watch('show_event_menu') !== true}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Menu entry URL', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'event_menu_url')}
                    required={true}>
                    <Controller
                      name="event_menu_url"
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          disabled={readOnly || watch('show_event_menu') !== true}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Flex>
          </Col>
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Description', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'description')}
                    required={false}>
                    <Controller
                      name="description"
                      control={control}
                      render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Enabled', { ns: 'reports' })}
                {...getValidationStatus(errors, 'status')}
                required={false}>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default MediaTypeForm;
