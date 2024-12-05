import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import { EventCorrelationFormInterface } from 'interfaces/api/event-correlation.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareEventCorrelationDto } from 'services/prepare-data/event-correlation.dto';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';
import Conditions from './_components/subscriptions/Conditions';

const MainForm: React.FC<MainFormInterface<EventCorrelationFormInterface>> = ({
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
    status: true
  };

  const methods = useForm<EventCorrelationFormInterface>({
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
    reset({ interfaces: [] });
  };

  const onSubmit: SubmitHandler<EventCorrelationFormInterface> = (values) => {
    handleSubmit(prepareEventCorrelationDto(values), handleReset);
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
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Name', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'name')}
                    required={true}>
                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          disabled={readOnly}
                          placeholder={t('Name', { ns: 'configuration' })}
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
                  <Form.Item label={t('Conditions', { ns: 'reports' })} required={true}>
                    <Flex vertical gap={'large'}>
                      <Conditions
                        setValue={setValue}
                        defaultData={get(defaultValues, 'conditions', [])}
                      />
                    </Flex>
                  </Form.Item>
                </Col>
              </Row>
            </Col>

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

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Operations', { ns: 'reports' })} required={false}>
                    <Row gutter={[20, 20]}>
                      <Col span={12}>
                        <Form.Item
                          label={t('Close old events', { ns: 'reports' })}
                          {...getValidationStatus(errors, 'close_old_events')}
                          required={false}>
                          <Controller
                            name="close_old_events"
                            control={control}
                            render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        <Form.Item
                          label={t('Close new events', { ns: 'reports' })}
                          {...getValidationStatus(errors, 'close_new_events')}
                          required={false}>
                          <Controller
                            name="close_new_events"
                            control={control}
                            render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                          />
                        </Form.Item>
                      </Col>
                      <Col span={12}>
                        {t('At least one operation must be selected.', { ns: 'configuration' })}
                      </Col>
                    </Row>
                  </Form.Item>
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
