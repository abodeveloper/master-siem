import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import { HouseKeepingFormInterface } from 'interfaces/api/housekeeping.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

export function prepareSettingsDto(item: HouseKeepingFormInterface) {
  return {
    ...item,

    hk_events_mode: get(item, 'hk_events_mode', '') === true ? '1' : '0',
    hk_services_mode: get(item, 'hk_services_mode', '') === true ? '1' : '0',
    hk_audit_mode: get(item, 'hk_audit_mode', '') === true ? '1' : '0',
    hk_sessions_mode: get(item, 'hk_sessions_mode', '') === true ? '1' : '0',
    hk_history_mode: get(item, 'hk_history_mode', '') === true ? '1' : '0',
    hk_trends_mode: get(item, 'hk_trends_mode', '') === true ? '1' : '0',

    hk_history_global: get(item, 'hk_history_global', '') === true ? '1' : '0',
    hk_trends_global: get(item, 'hk_trends_global', '') === true ? '1' : '0'
  };
}

const UpdateForm: React.FC<MainFormInterface<HouseKeepingFormInterface>> = ({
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
    hk_events_mode: '1',
    hk_events_trigger: '365d',
    hk_events_service: '1d',
    hk_events_internal: '1d',
    hk_events_discovery: '1d',
    hk_events_autoreg: '1d',
    hk_services_mode: '1',
    hk_services: '365d',
    hk_audit_mode: '1',
    hk_audit: '365d',
    hk_sessions_mode: '1',
    hk_sessions: '365d',
    hk_history_mode: '1',
    hk_history_global: '0',
    hk_history: '90d',
    hk_trends_mode: '1',
    hk_trends_global: '0',
    hk_trends: '365d',
    compression_status: '0',
    compress_older: '7d'
  };

  const methods = useForm<HouseKeepingFormInterface>({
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

  const onSubmit: SubmitHandler<HouseKeepingFormInterface> = (values) => {
    handleSubmit(prepareSettingsDto(values));
  };

  const onResetDefaults = () => {
    handleSubmit(mainDefaultValues);
  };

   useEffect(() => {
     reset(defaultValues);
   }, [JSON.stringify(defaultValues)]);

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
              <Typography.Title level={3}>{t('Events and alerts')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Enable internal housekeeping', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_events_mode')}
                      required={false}>
                      <Controller
                        name="hk_events_mode"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Autoregistration data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_events_autoreg')}
                      required={true}>
                      <Controller
                        name="hk_events_autoreg"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_events_mode') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Trigger data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_events_trigger')}
                      required={true}>
                      <Controller
                        name="hk_events_trigger"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_events_mode') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Service data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_events_service')}
                      required={true}>
                      <Controller
                        name="hk_events_service"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_events_mode') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Internal data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_events_internal')}
                      required={true}>
                      <Controller
                        name="hk_events_internal"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_events_mode') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Network discovery data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_events_discovery')}
                      required={true}>
                      <Controller
                        name="hk_events_discovery"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_events_mode') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('Services')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Enable internal housekeeping', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_services_mode')}
                      required={false}>
                      <Controller
                        name="hk_services_mode"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_services')}
                      required={true}>
                      <Controller
                        name="hk_services"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_services_mode') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('User sessions')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Enable internal housekeeping', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_sessions_mode')}
                      required={false}>
                      <Controller
                        name="hk_sessions_mode"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_sessions')}
                      required={true}>
                      <Controller
                        name="hk_sessions"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_sessions_mode') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('History')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Enable internal housekeeping', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_history_mode')}
                      required={false}>
                      <Controller
                        name="hk_history_mode"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Override item history period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_history_global')}
                      required={false}>
                      <Controller
                        name="hk_history_global"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_history')}
                      required={true}>
                      <Controller
                        name="hk_history"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_history_global') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('Trends')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Enable internal housekeeping', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_trends_mode')}
                      required={false}>
                      <Controller
                        name="hk_trends_mode"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Override item trend period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_trends_global')}
                      required={false}>
                      <Controller
                        name="hk_trends_global"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_trends')}
                      required={true}>
                      <Controller
                        name="hk_trends"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_trends_global') === false || readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Flex>
            </Flex>
            <Flex vertical gap={'10px'}>
              <Typography.Title level={3}>{t('Audit')}</Typography.Title>
              <Flex vertical gap={'20px'}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Enable internal housekeeping', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_audit_mode')}
                      required={false}>
                      <Controller
                        name="hk_audit_mode"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Data storage period', { ns: 'administration' })}
                      {...getValidationStatus(errors, 'hk_trends')}
                      required={true}>
                      <Controller
                        name="hk_audit"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={watch('hk_audit') === false || readOnly}
                          />
                        )}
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
