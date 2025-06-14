import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import { TopologyFormInterface } from 'interfaces/api/topology.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const MainForm: React.FC<MainFormInterface<TopologyFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    ip: yup.string().required('Field is required !'),
    host_ip: yup.string().required('Field is required !'),
    ip_range: yup.string().required('Field is required !'),
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {};

  const methods = useForm<TopologyFormInterface>({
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
    reset();
  };

  const onSubmit: SubmitHandler<TopologyFormInterface> = (values) => {
    handleSubmit(values, handleReset);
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
          <Flex vertical gap={'20px'}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('IP', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'ip')}
                  required={true}>
                  <Controller
                    name="ip"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Host IP', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'host_ip')}
                  required={true}>
                  <Controller
                    name="host_ip"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('IP range', { ns: 'configuration' })}
                  {...getValidationStatus(errors, 'ip_range')}
                  required={true}>
                  <Controller
                    name="ip_range"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Flex>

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
