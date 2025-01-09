// SubscriptionsForm.tsx
import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import { OptionInterface } from 'interfaces/common/option.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

interface Props {
  onSubmit: (user: any) => void;
  defaultValues?: any;
  readOnly?: boolean;
  onCancel: () => void;
  MESSAGE_TYPE_OPTIONS: OptionInterface[];
}

const TemplateForm: React.FC<Props> = ({
  defaultValues = {},
  readOnly = false,
  onSubmit,
  onCancel,
  MESSAGE_TYPE_OPTIONS
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    type: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {};

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    formState: { errors },
    reset,
    watch,
    setValue,
    getValues,
    handleSubmit
  } = methods;

  const handleReset = () => {
    reset();
  };

  const onSubmitHandler: SubmitHandler<any> = (values) => {
    onSubmit(values);
    handleReset();
  };

  useEffect(() => {
    const type = watch('type');
    const template = MESSAGE_TYPE_OPTIONS.find((item) => item.value == type);
    if (template) {
      setValue('subject', get(template, 'subject'));
      setValue('message', get(template, 'message'));
    }
  }, [watch('type')]);

  useEffect(() => {
    if (defaultValues == null) {
      reset({ type: '', subject: '', message: '' });
    } else {
      reset(defaultValues);
    }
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
              label={t('Message type', { ns: 'reports' })}
              {...getValidationStatus(errors, 'type')}
              required={false}>
              <Controller
                name="type"
                control={control}
                render={({ field }) => (
                  <CustomSelect {...field} options={MESSAGE_TYPE_OPTIONS} disabled={readOnly} />
                )}
              />
            </Form.Item>
          </Col>

          <Col span={24}>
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

          <Col span={24}>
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

export default TemplateForm;
