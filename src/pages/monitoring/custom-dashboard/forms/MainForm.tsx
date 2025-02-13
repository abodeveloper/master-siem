import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import { UserMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareDashboardDto } from 'services/prepare-data/dashboard.dto';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const MainForm: React.FC<MainFormInterface<any>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    name: yup.string().required(t('Field is required !') as string)
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {};

  const methods = useForm<any>({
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
    handleSubmit(prepareDashboardDto(values), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [defaultValues]);

  const { options: usersOptions } = useOptions({
    method: UserMethods.userGet,
    params: {},
    options: { label: 'username', value: 'userid' }
  });

  const DISPLAY_PERIODS = [
    {
      label: t('10 seconds', { ns: 'monitoring' }),
      value: '10'
    },
    {
      label: t('30 seconds', { ns: 'monitoring' }),
      value: '30'
    },
    {
      label: t('1 minute', { ns: 'monitoring' }),
      value: '60'
    },
    {
      label: t('2 minutes', { ns: 'monitoring' }),
      value: '120'
    },
    {
      label: t('10 minutes', { ns: 'monitoring' }),
      value: '600'
    },
    {
      label: t('30 minutes', { ns: 'monitoring' }),
      value: '1800'
    },
    {
      label: t('1 hour', { ns: 'monitoring' }),
      value: '3600'
    }
  ];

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
            <Col span={6}>
              <Form.Item
                label={t('Owner', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'users')}
                required={true}>
                <Controller
                  name="users"
                  control={control}
                  render={({ field }) => (
                    <CustomSelectWithCheckModal
                      {...field}
                      options={usersOptions}
                      label={t('Owner', { ns: 'monitoring' }) as string}
                      columns={[
                        {
                          title: t('Username'),
                          dataIndex: ['data', 'username']
                        },
                        {
                          title: t('Name'),
                          dataIndex: ['data', 'name']
                        },
                        {
                          title: t('Last name'),
                          dataIndex: ['data', 'surname']
                        }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item
                label={t('Name', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'name')}
                required={true}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Default page display period', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'display_period')}
                required={true}>
                <Controller
                  name="display_period"
                  control={control}
                  render={({ field }) => <CustomSelect {...field} options={DISPLAY_PERIODS} />}
                />
              </Form.Item>
            </Col>

            <Col span={6}>
              <Form.Item
                label={t('Start slideshow automatically', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'auto_start')}
                required={false}>
                <Controller
                  name="auto_start"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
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
