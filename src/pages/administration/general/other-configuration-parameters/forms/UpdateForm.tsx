import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row, Typography } from 'antd';
import { HostGroupMethods, HostMethods, UserGroupMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import useOptions from 'hooks/api/useOptions';
import { SettingsFormInterface } from 'interfaces/api/settings.inferface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

export function prepareSettingsDto(item: SettingsFormInterface) {
  return {
    ...item,

    snmptrap_logging: get(item, 'snmptrap_logging', '') === true ? '1' : '0',
    validate_uri_schemes: get(item, 'validate_uri_schemes', '') === true ? '1' : '0',
    iframe_sandboxing_enabled: get(item, 'iframe_sandboxing_enabled', '') === true ? '1' : '0'
  };
}

const UpdateForm: React.FC<MainFormInterface<SettingsFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    // hk_events_mode: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    url: '',
    snmptrap_logging: '1',
    login_attempts: '5',
    login_block: '30s',
    validate_uri_schemes: '1',
    uri_valid_schemes: 'http,https,ftp,file,mailto,tel,ssh',
    x_frame_options: 'SAMEORIGIN',
    iframe_sandboxing_enabled: '1',
    iframe_sandboxing_exceptions: '',
    connect_timeout: '3s',
    socket_timeout: '3s',
    media_type_test_timeout: '65s',
    item_test_timeout: '60s',
    script_timeout: '60s',
    report_test_timeout: '60s'
  };

  const methods = useForm<SettingsFormInterface>({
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

  const onSubmit: SubmitHandler<SettingsFormInterface> = (values) => {
    handleSubmit(prepareSettingsDto(values));
  };

  const onResetDefaults = () => {
    handleSubmit(mainDefaultValues);
  };

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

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
      className="update-form"
      name="update-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <Flex vertical gap={'25px'}>
            <Flex vertical gap={'10px'}>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Frontend URL', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'url')}
                      required={false}>
                      <Controller
                        name="url"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Group for discovered hosts', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'discovery_groupid')}
                      required={true}>
                      <Controller
                        name="discovery_groupid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect {...field} options={hostGroupsOptions} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('User group for database down message', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'alert_usrgrpid')}
                      required={false}>
                      <Controller
                        name="alert_usrgrpid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect {...field} options={userGroupsOptions} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Log unmatched SNMP traps', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'snmptrap_logging')}
                      required={false}>
                      <Controller
                        name="snmptrap_logging"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('Authorization')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Login attempts', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'login_attempts')}
                      required={true}>
                      <Controller
                        name="login_attempts"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Login blocking interval', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'login_block')}
                      required={true}>
                      <Controller
                        name="login_block"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('Security')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Validate URI schemes', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'validate_uri_schemes')}
                      required={false}>
                      <Controller
                        name="validate_uri_schemes"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Valid URI schemes', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'uri_valid_schemes')}
                      required={false}>
                      <Controller
                        name="uri_valid_schemes"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('validate_uri_schemes') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Use iframe sandboxing', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'iframe_sandboxing_enabled')}
                      required={false}>
                      <Controller
                        name="iframe_sandboxing_enabled"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Iframe sandboxing exceptions', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'iframe_sandboxing_exceptions')}
                      required={false}>
                      <Controller
                        name="iframe_sandboxing_exceptions"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('iframe_sandboxing_enabled') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('X-Frame-Options HTTP header', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'x_frame_options')}
                      required={true}>
                      <Controller
                        name="x_frame_options"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('Communication with SIEM server')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Network timeout', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'socket_timeout')}
                      required={true}>
                      <Controller
                        name="socket_timeout"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Connection timeout', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'connect_timeout')}
                      required={true}>
                      <Controller
                        name="connect_timeout"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Network timeout for media type test', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'media_type_test_timeout')}
                      required={true}>
                      <Controller
                        name="media_type_test_timeout"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Network timeout for script execution', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'script_timeout')}
                      required={true}>
                      <Controller
                        name="script_timeout"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Network timeout for item test', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'item_test_timeout')}
                      required={true}>
                      <Controller
                        name="item_test_timeout"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Network timeout for scheduled report test', {
                        ns: 'administration'
                      })}
                      {...getValidationStatus(errors, 'report_test_timeout')}
                      required={true}>
                      <Controller
                        name="report_test_timeout"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
          </Flex>
          {!readOnly && (
            <Form.Item>
              <Flex align="center" justify="end" gap="16px">
                <CustomModalConfirm
                  quicklyClose={true}
                  trigger={<CustomButton htmlType="button">{t('Reset defaults')}</CustomButton>}
                  onOk={() => onResetDefaults()}
                  content={t(`Reset all fields to default values ?`) as string}
                />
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
