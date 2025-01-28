import { yupResolver } from '@hookform/resolvers/yup';
import { Card, Col, Flex, Form, Row } from 'antd';
import { HostGroupMethods, UserGroupMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomScriptInput from 'components/form-elements/custom-script-input/CustomScriptInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import useOptions from 'hooks/api/useOptions';
import { ScriptFormInterface } from 'interfaces/api/script.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareScriptDto } from 'services/prepare-data/script.dto';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';
import * as yup from 'yup';

const MainForm: React.FC<MainFormInterface<ScriptFormInterface>> = ({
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
    scope: '1',
    type: '5',
    groupid: '0',
    usrgrpid: '0',
    timeout: '30s',
    host_access: '2',
    execute_on: '0',
    authtype: '0'
  };

  const methods = useForm<ScriptFormInterface>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors },
    reset,
    handleSubmit: handleFormSubmit
  } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmit: SubmitHandler<ScriptFormInterface> = (values) => {
    handleSubmit(prepareScriptDto(values), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [defaultValues]);

  const {
    fields: parameterFields,
    append: appendParametres,
    remove: removeParameter
  } = useFieldArray({
    control,
    name: 'parameters'
  });

  const { options: hostGroupsOptions } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {},
    options: { label: 'name', value: 'groupid' }
  });

  const { options: userGroupsOptions } = useOptions({
    method: UserGroupMethods.userGroupGet,
    params: {},
    options: { label: 'name', value: 'usrgrpid' }
  });

  return (
    <Form
      layout="vertical"
      className="create-form"
      name="create-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Name', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'name')}
                    required={true}>
                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Scope', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'scope')}
                    required={false}>
                    <Controller
                      name="scope"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Action operation', { ns: 'administration' }),
                              value: '1'
                            },
                            {
                              label: t('Manual host action', { ns: 'administration' }),
                              value: '2'
                            },
                            {
                              label: t('Manual event action', { ns: 'administration' }),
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

            {(watch('scope') === '2' || watch('scope') === '4') && (
              <Col span={24}>
                <Row gutter={[20, 20]}>
                  <Col span={12}>
                    <Form.Item
                      label={t('Menu path', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'menu_path')}
                      required={false}>
                      <Controller
                        name="menu_path"
                        control={control}
                        render={({ field }) => (
                          <CustomInput {...field} placeholder={'<sub-menu/sub-menu/...>'} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
            )}

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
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
                              label: t('Webhook', { ns: 'administration' }),
                              value: '5'
                            },
                            {
                              label: t('Script', { ns: 'administration' }),
                              value: '0'
                            },
                            {
                              label: t('SSH', { ns: 'administration' }),
                              value: '2'
                            },
                            {
                              label: t('Telnet', { ns: 'administration' }),
                              value: '3'
                            },
                            {
                              label: t('IPMI', { ns: 'administration' }),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>

            {watch('type') === '5' && (
              <>
                <Col span={24}>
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
                </Col>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Script', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'command')}
                        required={true}>
                        <Controller
                          name="command"
                          control={control}
                          render={({ field }) => <CustomScriptInput {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
                <Col span={24}>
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
                </Col>
              </>
            )}

            {watch('type') === '0' && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Execute on', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'execute_on')}
                        required={false}>
                        <Controller
                          name="execute_on"
                          control={control}
                          render={({ field }) => (
                            <CustomRadioButtons
                              {...field}
                              options={[
                                {
                                  label: t('SIEM agent', { ns: 'administration' }),
                                  value: '0'
                                },
                                {
                                  label: t('SIEM server', { ns: 'administration' }),
                                  value: '1'
                                },
                                {
                                  label: t('SIEM server (proxy)', { ns: 'administration' }),
                                  value: '2'
                                }
                              ]}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Commands', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'command')}
                        required={true}>
                        <Controller
                          name="command"
                          control={control}
                          render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
              </>
            )}

            {watch('type') === '2' && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={6}>
                      <Form.Item
                        label={t('Authentication method', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'authtype')}
                        required={false}>
                        <Controller
                          name="authtype"
                          control={control}
                          render={({ field }) => (
                            <CustomRadioButtons
                              {...field}
                              options={[
                                {
                                  label: t('Password', { ns: 'administration' }),
                                  value: '0'
                                },
                                {
                                  label: t('Public key', { ns: 'administration' }),
                                  value: '1'
                                }
                              ]}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>

                {watch('authtype') === '0' ? (
                  <>
                    <Col span={24}>
                      <Row gutter={[20, 20]}>
                        <Col span={4}>
                          <Form.Item
                            label={t('Username', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'username')}
                            required={true}>
                            <Controller
                              name="username"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={4}>
                          <Form.Item
                            label={t('Password', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'password')}
                            required={false}>
                            <Controller
                              name="password"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={4}>
                          <Form.Item
                            label={t('Port', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'port')}
                            required={false}>
                            <Controller
                              name="port"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Col>
                  </>
                ) : (
                  <>
                    <Col span={24}>
                      <Row gutter={[20, 20]}>
                        <Col span={3}>
                          <Form.Item
                            label={t('Username', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'username')}
                            required={true}>
                            <Controller
                              name="username"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={3}>
                          <Form.Item
                            label={t('Public key file', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'publickey')}
                            required={true}>
                            <Controller
                              name="publickey"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={3}>
                          <Form.Item
                            label={t('Pricate key file', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'privatekey')}
                            required={true}>
                            <Controller
                              name="privatekey"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={3}>
                          <Form.Item
                            label={t('Port', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'port')}
                            required={false}>
                            <Controller
                              name="port"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Col>
                  </>
                )}

                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Commands', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'command')}
                        required={true}>
                        <Controller
                          name="command"
                          control={control}
                          render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
              </>
            )}

            {watch('type') === '3' && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={4}>
                      <Form.Item
                        label={t('Username', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'username')}
                        required={true}>
                        <Controller
                          name="username"
                          control={control}
                          render={({ field }) => <CustomInput {...field} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      <Form.Item
                        label={t('Password', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'password')}
                        required={false}>
                        <Controller
                          name="password"
                          control={control}
                          render={({ field }) => <CustomInput {...field} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={4}>
                      <Form.Item
                        label={t('Port', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'port')}
                        required={false}>
                        <Controller
                          name="port"
                          control={control}
                          render={({ field }) => <CustomInput {...field} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>

                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Commands', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'command')}
                        required={true}>
                        <Controller
                          name="command"
                          control={control}
                          render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
              </>
            )}

            {watch('type') === '1' && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Command', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'command')}
                        required={true}>
                        <Controller
                          name="command"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
              </>
            )}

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

            {(watch('scope') === '2' || watch('scope') === '4') && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={6}>
                      <Form.Item
                        label={t('Required host permissions', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'host_access')}
                        required={false}>
                        <Controller
                          name="host_access"
                          control={control}
                          render={({ field }) => (
                            <CustomRadioButtons
                              {...field}
                              options={[
                                {
                                  label: t('Read', { ns: 'administration' }),
                                  value: '2'
                                },
                                {
                                  label: t('Write', { ns: 'administration' }),
                                  value: '3'
                                }
                              ]}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
              </>
            )}

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Host groups', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'groupid')}
                    required={false}>
                    <Controller
                      name="groupid"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          options={[{ label: t('All'), value: '0' }, ...hostGroupsOptions]}
                          {...field}
                          disabled={readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>

                {(watch('scope') === '2' || watch('scope') === '4') && (
                  <Col span={6}>
                    <Form.Item
                      label={t('User groups', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'usrgrpid')}
                      required={false}>
                      <Controller
                        name="usrgrpid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            options={[{ label: t('All'), value: '0' }, ...userGroupsOptions]}
                            {...field}
                            disabled={readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                )}
              </Row>
            </Col>
          </Row>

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
