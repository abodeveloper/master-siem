import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomColorPicker from 'components/form-elements/custom-color-picker/CustomColorPicker';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import { SettingsFormInterface } from 'interfaces/api/settings.inferface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get, isString } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

export const rgbToHex = (r: number, g: number, b: number) => {
  const toHex = (x: any) => {
    const hex = x.toString(16).padStart(2, '0');
    return hex.toUpperCase();
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
};

export const sanitizeColor = (color: any) => {
  if (isString(color)) {
    return color.startsWith('#') ? color.slice(1) : color;
  } else {
    const r = Math.floor(get(color, 'metaColor.r', 0));
    const g = Math.floor(get(color, 'metaColor.g', 0));
    const b = Math.floor(get(color, 'metaColor.b', 0));

    const HEX = rgbToHex(r, g, b);

    return HEX.startsWith('#') ? HEX.slice(1) : HEX;
  }
};

export function prepareSettingsDto(item: SettingsFormInterface) {
  return {
    // ...item,
    ok_period: get(item, 'ok_period', ''),
    blink_period: get(item, 'blink_period', ''),

    severity_color_0: sanitizeColor(get(item, 'severity_color_0', '')),
    severity_color_1: sanitizeColor(get(item, 'severity_color_1', '')),
    severity_color_2: sanitizeColor(get(item, 'severity_color_2', '')),
    severity_color_3: sanitizeColor(get(item, 'severity_color_3', '')),
    severity_color_4: sanitizeColor(get(item, 'severity_color_4', '')),
    severity_color_5: sanitizeColor(get(item, 'severity_color_5', ''))
  };
}

const UpdateForm: React.FC<MainFormInterface<SettingsFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({});

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    ok_period: '5m',
    blink_period: '2m',

    severity_color_0: '97AAB3',
    severity_color_1: '7499FF',
    severity_color_2: 'FFC859',
    severity_color_3: 'FFA059',
    severity_color_4: 'E97659',
    severity_color_5: 'E45959',

    severity_name_0: 'Not classified',
    severity_name_1: 'Information',
    severity_name_2: 'Warning',
    severity_name_3: 'Average',
    severity_name_4: 'High',
    severity_name_5: 'Disaster'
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
                  label={t('Display OK triggers for ', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'ok_period')}
                  required={true}>
                  <Controller
                    name="ok_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('On status change triggers blink for', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'blink_period')}
                  required={true}>
                  <Controller
                    name="blink_period"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Not classified', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'severity_color_0')}
                  required={true}>
                  <Controller
                    name="severity_color_0"
                    control={control}
                    render={({ field }) => <CustomColorPicker {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Information', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'severity_color_1')}
                  required={true}>
                  <Controller
                    name="severity_color_1"
                    control={control}
                    render={({ field }) => <CustomColorPicker {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Warning', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'severity_color_2')}
                  required={true}>
                  <Controller
                    name="severity_color_2"
                    control={control}
                    render={({ field }) => <CustomColorPicker {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Average', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'severity_color_3')}
                  required={true}>
                  <Controller
                    name="severity_color_3"
                    control={control}
                    render={({ field }) => <CustomColorPicker {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('High', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'severity_color_4')}
                  required={true}>
                  <Controller
                    name="severity_color_4"
                    control={control}
                    render={({ field }) => <CustomColorPicker {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Disaster', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'severity_color_5')}
                  required={true}>
                  <Controller
                    name="severity_color_5"
                    control={control}
                    render={({ field }) => <CustomColorPicker {...field} disabled={readOnly} />}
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
