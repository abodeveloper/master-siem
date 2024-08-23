// SubscriptionsForm.tsx
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { OptionInterface } from 'interfaces/common/option.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

interface SubscriptionsFormProps {
  onSubmit: (user: any) => void;
  defaultValues?: any;
  readOnly?: boolean;
  onCancel: () => void;
  userOptions: OptionInterface[];
  GENERATE_REPORT_BY_OPTIONS: OptionInterface[];
  STATUS_OPTIONS: OptionInterface[];
}

const UsersForm: React.FC<SubscriptionsFormProps> = ({
  defaultValues = {},
  readOnly = false,
  onSubmit,
  onCancel,
  userOptions,
  GENERATE_REPORT_BY_OPTIONS,
  STATUS_OPTIONS
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    userid: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    access_userid: '0',
    exclude: '0'
  };

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    formState: { errors },
    reset,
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
              label={t('Recipient', { ns: 'reports' })}
              {...getValidationStatus(errors, 'userid')}
              required={true}>
              <Controller
                name="userid"
                control={control}
                render={({ field }) => <CustomSelect {...field} options={userOptions} />}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('Generate report by', { ns: 'reports' })}
              {...getValidationStatus(errors, 'access_userid')}
              required={false}>
              <Controller
                name="access_userid"
                control={control}
                render={({ field }) => (
                  <CustomRadioButtons
                    {...field}
                    options={GENERATE_REPORT_BY_OPTIONS}
                    disabled={readOnly}
                  />
                )}
              />
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              label={t('Status', { ns: 'reports' })}
              {...getValidationStatus(errors, 'exclude')}
              required={false}>
              <Controller
                name="exclude"
                control={control}
                render={({ field }) => (
                  <CustomRadioButtons {...field} options={STATUS_OPTIONS} disabled={readOnly} />
                )}
              />
            </Form.Item>
          </Col>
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

export default UsersForm;
