import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInputNumber from 'components/form-elements/custom-input-number/CustomInputNumber';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const UpdateForm: React.FC<MainFormInterface<any>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    hours: yup.string().required(t('Field is required!') as string),
    days: yup
      .number()
      .required(t('Field is required!') as string)
      .min(7, t('Days must be at least 7 !') as string)
      .max(365, t('Days must not exceed 365 !') as string)
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    hours: 12,
    days: 7,
    is_active: true,
    sync_enabled: false,
    file_type: 'gzip',
    sync_config: {
      port: '',
      host_addr: '',
      username: '',
      password: '',
      remote_path: ''
    }
  };

  const methods = useForm<any>({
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

  const onSubmit: SubmitHandler<any> = (values) => {
    function prepareDto(item: any) {
      const hours = get(item, 'hours');
      const days = get(item, 'days');
      const file_type = get(item, 'file_type');
      const is_active = get(item, 'is_active');
      const sync_enabled = get(item, 'sync_enabled');
      const sync_config = get(item, 'sync_config');

      return {
        hours,
        days,
        is_active,
        file_type,
        sync_enabled,
        sync_config
      };
    }

    const data = prepareDto(values);

    handleSubmit(data);
  };

  const onResetDefaults = () => {
    handleSubmit(mainDefaultValues);
  };

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  const HOURS_OPTIONS: any = [];

  for (let i = 0; i <= 23; i++) {
    HOURS_OPTIONS.push({
      value: i.toString(),
      label: i.toString()
    });
  }

  return (
    <Form
      layout="vertical"
      className="update-form"
      name="update-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
          <Flex vertical gap={'20px'}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Days (7-365)', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'days')}
                  required={true}>
                  <Controller
                    name="days"
                    control={control}
                    render={({ field }) => <CustomInputNumber {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Hours', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'hours')}
                  required={true}>
                  <Controller
                    name="hours"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={HOURS_OPTIONS}
                        showSearch={false}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('File type', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'file_type')}
                  required={true}>
                  <Controller
                    name="file_type"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={[
                          {
                            label: 'sql',
                            value: 'sql'
                          },
                          {
                            label: 'gzip',
                            value: 'gzip'
                          }
                        ]}
                        showSearch={false}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Enabled', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'is_active')}
                  required={false}>
                  <Controller
                    name="is_active"
                    control={control}
                    render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Sync Enabled', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'sync_enabled')}
                  required={false}>
                  <Controller
                    name="sync_enabled"
                    control={control}
                    render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            {watch('sync_enabled') === true && (
              <>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Port', { ns: 'configuration' })}
                      {...getValidationStatus(errors, 'sync_config.port')}
                      required={false}>
                      <Controller
                        name="sync_config.port"
                        control={control}
                        render={({ field }) => <CustomInputNumber {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Host address', { ns: 'configuration' })}
                      {...getValidationStatus(errors, 'sync_config.host_addr')}
                      required={false}>
                      <Controller
                        name="sync_config.host_addr"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Username', { ns: 'configuration' })}
                      {...getValidationStatus(errors, 'sync_config.username')}
                      required={false}>
                      <Controller
                        name="sync_config.username"
                        control={control}
                        render={({ field }) => <CustomInputNumber {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Password', { ns: 'configuration' })}
                      {...getValidationStatus(errors, 'sync_config.password')}
                      required={false}>
                      <Controller
                        name="sync_config.password"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={12}>
                    <Form.Item
                      label={t('Remote path', { ns: 'configuration' })}
                      {...getValidationStatus(errors, 'sync_config.remote_path')}
                      required={false}>
                      <Controller
                        name="sync_config.remote_path"
                        control={control}
                        render={({ field }) => <CustomInputNumber {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </>
            )}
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
