import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import { DashboardMethods, UserMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomDatePicker from 'components/form-elements/custom-date-picker/CustomDatePicker';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import CustomTimePicker from 'components/form-elements/custom-time-picker/CustomTimePicker';
import useOptions from 'hooks/api/useOptions';
import useScheduledReportOptions from 'hooks/options/useScheduledReportOptions';
import { ScheduledReportFormInterface } from 'interfaces/api/scheduled-report';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareScheduledReportDto } from 'services/prepare-data/scheduled-report';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';
import UserGroups from './_components/subscriptions/UserGroups';
import Users from './_components/subscriptions/Users';

const MainForm: React.FC<MainFormInterface<ScheduledReportFormInterface>> = ({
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

  const { CYCLE_OPTIONS, PERIOD_OPTONS, WEEK_OPTIONS } = useScheduledReportOptions();

  const { options: userOptions } = useOptions({
    method: UserMethods.userGet,
    params: {},
    options: { label: 'username', value: 'userid' }
  });

  const { options: dashboardOptions } = useOptions({
    method: DashboardMethods.dashboardGet,
    params: {},
    options: { label: 'name', value: 'dashboardid' }
  });

  const mainDefaultValues = {
    period: '0',
    cycle: '0'
  };

  const methods = useForm<ScheduledReportFormInterface>({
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

  const onSubmit: SubmitHandler<ScheduledReportFormInterface> = (values) => {
    handleSubmit(prepareScheduledReportDto(values), handleReset);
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
                <Col span={6}>
                  <Form.Item
                    label={t('Name', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'name')}
                    required={true}>
                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          disabled={readOnly}
                          placeholder={t('Name', { ns: 'reports' })}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Owner', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'userid')}
                    required={true}>
                    <Controller
                      name="userid"
                      control={control}
                      render={({ field }) => <CustomSelect {...field} options={userOptions} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Dashboard', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'dashboardid')}
                    required={true}>
                    <Controller
                      name="dashboardid"
                      control={control}
                      render={({ field }) => <CustomSelect {...field} options={dashboardOptions} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={18}>
                  <Form.Item
                    label={t('Period', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'period')}
                    required={false}>
                    <Controller
                      name="period"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={PERIOD_OPTONS}
                          disabled={readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Cycle', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'cycle')}
                    required={false}>
                    <Controller
                      name="cycle"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={CYCLE_OPTIONS}
                          disabled={readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={6}>
                  <Form.Item
                    label={t('Start time', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'start_time')}
                    required={true}>
                    <Controller
                      name="start_time"
                      control={control}
                      render={({ field }) => <CustomTimePicker {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>

            {watch('cycle') === '1' && (
              <Col span={24}>
                <Row gutter={[20, 20]}>
                  <Col span={12}>
                    <Form.Item
                      label={t('Repeat on', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'weekdays')}
                      required={true}>
                      <Controller
                        name="weekdays"
                        control={control}
                        render={({ field }) => (
                          <CustomCheckboxGroup {...field} options={WEEK_OPTIONS} span={6} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
            )}

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Start date', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'active_since')}
                    required={false}>
                    <Controller
                      name="active_since"
                      control={control}
                      render={({ field }) => <CustomDatePicker {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('End date', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'active_till')}
                    required={false}>
                    <Controller
                      name="active_till"
                      control={control}
                      render={({ field }) => <CustomDatePicker {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Subject', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'subject')}
                    required={false}>
                    <Controller
                      name="subject"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Message', { ns: 'reports' })}
                    {...getValidationStatus(errors, 'message')}
                    required={false}>
                    <Controller
                      name="message"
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
                  <Form.Item label={t('Subscriptions', { ns: 'reports' })} required={true}>
                    <Flex vertical gap={'large'}>
                      <Users setValue={setValue} defaultData={get(defaultValues, 'users', [])} />
                      <UserGroups
                        setValue={setValue}
                        defaultData={get(defaultValues, 'user_groups', [])}
                      />
                    </Flex>
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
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
