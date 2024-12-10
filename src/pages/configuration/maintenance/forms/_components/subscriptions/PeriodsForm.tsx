// SubscriptionsForm.tsx
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row, TimePicker } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomDatePicker from 'components/form-elements/custom-date-picker/CustomDatePicker';
import CustomInputNumber from 'components/form-elements/custom-input-number/CustomInputNumber';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import dayjs from 'dayjs';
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
  TIMEPERIOD_TYPE_OPTIONS: OptionInterface[];
}

const PeriodsForm: React.FC<FormProps> = ({
  defaultValues = {},
  readOnly = false,
  onSubmit,
  onCancel,
  TIMEPERIOD_TYPE_OPTIONS
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    timeperiod_type: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    timeperiod_type: '0',
    days: '0',
    hours: '1',
    minutes: '1',
    every: '1',
    start_date: dayjs(),
    start_time: dayjs('00:00', 'HH:mm')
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
              label={t('Period type', { ns: 'reports' })}
              {...getValidationStatus(errors, 'timeperiod_type')}
              required={true}>
              <Controller
                name="timeperiod_type"
                control={control}
                render={({ field }) => (
                  <CustomSelect {...field} options={TIMEPERIOD_TYPE_OPTIONS} disabled={readOnly} />
                )}
              />
            </Form.Item>
          </Col>

          {watch('timeperiod_type') == '0' && (
            <Col span={24}>
              <Form.Item
                label={t('Date', { ns: 'configuration' })}
                {...getValidationStatus(errors, 'start_date')}
                required={true}>
                <Controller
                  name="start_date"
                  control={control}
                  render={({ field }) => <CustomDatePicker {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          )}

          {watch('timeperiod_type') == '2' && (
            <>
              <Col span={12}>
                <Form.Item
                  label={t('Every day(s)', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'every')}
                  required={true}>
                  <Controller
                    name="every"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label={t('At', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'start_time')}
                  required={false}>
                  <Controller
                    name="start_time"
                    control={control}
                    render={({ field }) => (
                      <TimePicker
                        style={{ width: '100%' }}
                        {...field}
                        format={'HH:mm'}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          {watch('timeperiod_type') == '3' && (
            <>
              <Col span={12}>
                <Form.Item
                  label={t('Every week(s)', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'every')}
                  required={true}>
                  <Controller
                    name="every"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label={t('At', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'start_time')}
                  required={false}>
                  <Controller
                    name="start_time"
                    control={control}
                    render={({ field }) => (
                      <TimePicker
                        style={{ width: '100%' }}
                        {...field}
                        format={'HH:mm'}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Form.Item
                  label={t('Day of week', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'dayofweek')}
                  required={true}>
                  <Controller
                    name="dayofweek"
                    control={control}
                    render={({ field }) => (
                      <CustomCheckboxGroup
                        {...field}
                        options={[
                          {
                            label: t('Monday'),
                            value: '1'
                          },
                          {
                            label: t('Tuesday'),
                            value: '2'
                          },
                          {
                            label: t('Wednesday'),
                            value: '4'
                          },
                          {
                            label: t('Thursday'),
                            value: '8'
                          },
                          {
                            label: t('Friday'),
                            value: '16'
                          },
                          {
                            label: t('Saturday'),
                            value: '32'
                          },
                          {
                            label: t('Sunday'),
                            value: '64'
                          }
                        ]}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </>
          )}

          {watch('timeperiod_type') == '4' && (
            <>
              <Col span={24}>
                <Form.Item
                  label={t('Month', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'month')}
                  required={true}>
                  <Controller
                    name="month"
                    control={control}
                    render={({ field }) => (
                      <CustomCheckboxGroup
                        {...field}
                        options={[
                          {
                            label: t('January'),
                            value: '1'
                          },
                          {
                            label: t('February'),
                            value: '2'
                          },
                          {
                            label: t('March'),
                            value: '4'
                          },
                          {
                            label: t('April'),
                            value: '8'
                          },
                          {
                            label: t('May'),
                            value: '16'
                          },
                          {
                            label: t('June'),
                            value: '32'
                          },
                          {
                            label: t('July'),
                            value: '64'
                          },
                          {
                            label: t('August'),
                            value: '128'
                          },
                          {
                            label: t('September'),
                            value: '256'
                          },
                          {
                            label: t('October'),
                            value: '512'
                          },
                          {
                            label: t('November'),
                            value: '1024'
                          },
                          {
                            label: t('December'),
                            value: '2048'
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
                  label={t('Date', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'date_type')}
                  required={false}>
                  <Controller
                    name="date_type"
                    control={control}
                    render={({ field }) => (
                      <CustomRadioButtons
                        {...field}
                        options={[
                          {
                            label: t('Day of month'),
                            value: '1'
                          },
                          {
                            label: t('Day of week'),
                            value: '2'
                          }
                        ]}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>

              {watch('date_type') == '1' && (
                <>
                  <Col span={12}>
                    <Form.Item
                      label={t('Day of month', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'day')}
                      required={true}>
                      <Controller
                        name="day"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={12}>
                    <Form.Item
                      label={t('At', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'start_time')}
                      required={false}>
                      <Controller
                        name="start_time"
                        control={control}
                        render={({ field }) => (
                          <TimePicker
                            style={{ width: '100%' }}
                            {...field}
                            format={'HH:mm'}
                            disabled={readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('date_type') == '2' && (
                <>
                  <Col span={12}>
                    <Form.Item
                      label={t('Every', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'every')}
                      required={true}>
                      <Controller
                        name="every"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              {
                                label: t('First'),
                                value: '1'
                              },
                              {
                                label: t('Second'),
                                value: '2'
                              },
                              {
                                label: t('Third'),
                                value: '3'
                              },
                              {
                                label: t('Fouth'),
                                value: '4'
                              },
                              {
                                label: t('Last'),
                                value: '5'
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
                      label={t('Day of week', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'dayofweek')}
                      required={true}>
                      <Controller
                        name="dayofweek"
                        control={control}
                        render={({ field }) => (
                          <CustomCheckboxGroup
                            {...field}
                            options={[
                              {
                                label: t('Monday'),
                                value: '1'
                              },
                              {
                                label: t('Tuesday'),
                                value: '2'
                              },
                              {
                                label: t('Wednesday'),
                                value: '4'
                              },
                              {
                                label: t('Thursday'),
                                value: '8'
                              },
                              {
                                label: t('Friday'),
                                value: '16'
                              },
                              {
                                label: t('Saturday'),
                                value: '32'
                              },
                              {
                                label: t('Sunday'),
                                value: '64'
                              }
                            ]}
                            disabled={readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}
            </>
          )}

          <>
            <Col span={24}>
              <Form.Item label={t('Maintenance period length', { ns: 'reports' })} required={true}>
                <Row gutter={[20, 20]}>
                  <Col span={8}>
                    <Form.Item
                      label={t('Days', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'days')}
                      required={false}>
                      <Controller
                        name="days"
                        control={control}
                        render={({ field }) => <CustomInputNumber {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label={t('Hours', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'hours')}
                      required={false}>
                      <Controller
                        name="hours"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={Array.from({ length: 24 }, (_, i) => ({
                              value: i,
                              label: String(i) // Label faqat son ko'rsatadi
                            }))}
                            disabled={readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label={t('Minutes', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'minutes')}
                      required={false}>
                      <Controller
                        name="minutes"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={Array.from({ length: 60 }, (_, i) => ({
                              value: i,
                              label: String(i)
                            }))}
                            disabled={readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Form.Item>
            </Col>
          </>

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

export default PeriodsForm;
