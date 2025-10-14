import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import { DiscoveryRuleFormInterface } from 'interfaces/api/discovery-rule.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareUsbDeviceGroupDto } from 'services/prepare-data/usb-device-group.dto';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const MainForm: React.FC<MainFormInterface<DiscoveryRuleFormInterface>> = ({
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

  const { options: UsbDeviceOptions } = useOptions({
    method: 'usbdevice.get',
    params: {},
    options: { label: 'description', value: 'id' }
  });

  const { options: CompDeviceOptions } = useOptions({
    method: 'comp_device.get',
    params: {},
    options: { label: 'pc_name', value: 'id' }
  });

  const mainDefaultValues = {
    name: '',
    usbdevice_ids: [],
    compdevice_ids: []
  };

  const methods = useForm<DiscoveryRuleFormInterface>({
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

  const onSubmit: SubmitHandler<any> = (values) => {
    handleSubmit(prepareUsbDeviceGroupDto(values), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [JSON.stringify(defaultValues)]);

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
                    label={t('Name')}
                    {...getValidationStatus(errors, 'name')}
                    required={true}>
                    <Controller
                      name="name"
                      control={control}
                      render={({ field }) => (
                        <CustomInput {...field} disabled={readOnly} placeholder={t('Name')} />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('USB devices')}
                    {...getValidationStatus(errors, 'usbdevice_ids')}
                    required={false}>
                    <Controller
                      name="usbdevice_ids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={UsbDeviceOptions} mode="multiple" />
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
                    label={t('Computer devices')}
                    {...getValidationStatus(errors, 'compdevice_ids')}
                    required={false}>
                    <Controller
                      name="compdevice_ids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={CompDeviceOptions} mode="multiple" />
                      )}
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
