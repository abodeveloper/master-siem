import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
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
    default_lang: get(item, 'default_lang', ''),
    default_theme: get(item, 'default_theme', ''),
    work_period: get(item, 'work_period', ''),
    history_period: get(item, 'history_period', ''),
    period_default: get(item, 'period_default', ''),
    max_period: get(item, 'max_period', ''),

    server_check_interval: get(item, 'server_check_interval', '') === true ? '10' : '0',
    show_technical_errors: get(item, 'show_technical_errors', '') === true ? '1' : '0'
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
    work_period: yup.string().required('Field is required !'),
    history_period: yup.string().required('Field is required !'),
    period_default: yup.string().required('Field is required !'),
    max_period: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    default_lang: 'en_GB',
    default_theme: 'blue-theme',

    server_check_interval: '10',
    work_period: '1-5,09:00-18:00',
    show_technical_errors: '0',
    history_period: '24h',
    period_default: '1h',
    max_period: '2y',

    // ishlatilmagan
    search_limit: '1000',
    max_overview_table_size: '50',
    max_in_table: '50'

    // severity_color_0: '97AAB3',
    // severity_color_1: '7499FF',
    // severity_color_2: 'FFC859',
    // severity_color_3: 'FFA059',
    // severity_color_4: 'E97659',
    // severity_color_5: 'E45959',

    // severity_name_0: 'Not classified',
    // severity_name_1: 'Information',
    // severity_name_2: 'Warning',
    // severity_name_3: 'Average',
    // severity_name_4: 'High',
    // severity_name_5: 'Disaster'
  };

  const methods = useForm<SettingsFormInterface>({
    defaultValues: { ...defaultValues },
    resolver
  });

  const {
    reset,
    control,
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

  const THEME_TYPES = [
    {
      label: t('Light'),
      value: 'blue-theme'
    },
    {
      label: t('Dark'),
      value: 'dark-theme'
    }
  ];

  const LANG_TYPES = [
    {
      label: t('English'),
      value: 'en_US'
    },
    {
      label: t('Russian'),
      value: 'ru_RU'
    },
    {
      label: t('Uzbek'),
      value: 'en_GB'
    }
  ];

  const rangePresets: { label: string; value: string }[] = [
    { label: t('Last 1 Hour'), value: '1h' },
    { label: t('Last 3 Hours'), value: '3h' },
    { label: t('Last 6 Hours'), value: '6h' },
    { label: t('Last 12 Hours'), value: '12h' },
    { label: t('Last 1 Day'), value: '1d' },
    { label: t('Last 2 Days'), value: '2d' },
    { label: t('Last 7 Days'), value: '7d' },
    { label: t('Last 30 Days'), value: '30d' },
    { label: t('Last 3 Months'), value: '3m' },
    { label: t('Last 6 Months'), value: '6m' },
    { label: t('Last 1 Year'), value: '1y' },
    { label: t('Last 2 Years'), value: '2y' },
    { label: t('Last 5 Minutes'), value: '5m' },
    { label: t('Last 15 Minutes'), value: '15m' },
    { label: t('Last 30 Minutes'), value: '30m' }
  ];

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
                  label={t('Default language', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'default_lang')}
                  required={false}>
                  <Controller
                    name="default_lang"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={LANG_TYPES}
                        showSearch={false}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Default theme', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'default_theme')}
                  required={false}>
                  <Controller
                    name="default_theme"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={THEME_TYPES}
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
                  label={t('Working time', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'work_period')}
                  required={true}>
                  <Controller
                    name="work_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Max history display period', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'history_period')}
                  required={true}>
                  <Controller
                    name="history_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Time filter default period', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'period_default')}
                  required={true}>
                  <Controller
                    name="period_default"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={rangePresets}
                        showSearch={false}
                        disabled={readOnly}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Max period for time selector', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'max_period')}
                  required={true}>
                  <Controller
                    name="max_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Show warning if Zabbix server is down', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'server_check_interval')}
                  required={false}>
                  <Controller
                    name="server_check_interval"
                    control={control}
                    render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Show technical errors', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'show_technical_errors')}
                  required={false}>
                  <Controller
                    name="show_technical_errors"
                    control={control}
                    render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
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
