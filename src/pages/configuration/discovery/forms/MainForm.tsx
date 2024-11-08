import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import { ProxyMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import { DiscoveryRuleFormInterface } from 'interfaces/api/discovery-rule.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareDiscoveryRuleDto } from 'services/prepare-data/discovery-rule.dto';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';
import Checks from './_components/subscriptions/Checks';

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


  const { options: proxyOptions } = useOptions({
    method: ProxyMethods.proxyGet,
    params: {},
    options: { label: 'host', value: 'proxyid' }
  });

  const mainDefaultValues = {
    iprange: '192.168.0.1-254',
    delay: '1h',
    status: true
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
    reset({ interfaces: [] });
  };

  const onSubmit: SubmitHandler<DiscoveryRuleFormInterface> = (values) => {
    handleSubmit(prepareDiscoveryRuleDto(values), handleReset);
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
                <Col span={6}>
                  <Form.Item
                    label={t('Discovery by proxy', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'proxy_hostid')}
                    required={false}>
                    <Controller
                      name="proxy_hostid"
                      control={control}
                      render={({ field }) => <CustomSelect {...field} options={proxyOptions} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('IP range', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'iprange')}
                    required={true}>
                    <Controller
                      name="iprange"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Update interval', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'delay')}
                    required={true}>
                    <Controller
                      name="delay"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Checks', { ns: 'reports' })} required={true}>
                    <Flex vertical gap={'large'}>
                      <Checks setValue={setValue} defaultData={get(defaultValues, 'dchecks', [])} />
                    </Flex>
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
