import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import { HostGroupMethods, HostMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomDatePicker from 'components/form-elements/custom-date-picker/CustomDatePicker';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import dayjs from 'dayjs';
import useOptions from 'hooks/api/useOptions';
import { MaintenanceFormInterface } from 'interfaces/api/maintenance.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareMaintenanceDto } from 'services/prepare-data/maintenance.dto';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';
import * as yup from 'yup';
import TimePeriods from './_components/subscriptions/TimePeriods';

const MainForm: React.FC<MainFormInterface<MaintenanceFormInterface>> = ({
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

  const mainDefaultValues = {
    maintenance_type: '0',
    tags_evaltype: '0',
    active_since: dayjs(),
    active_till: dayjs().add(1, 'day'),
    tags: [{ tag: '', operator: '0', value: '' }]
  };

  const methods = useForm<MaintenanceFormInterface>({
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

  const onSubmit: SubmitHandler<MaintenanceFormInterface> = (values) => {
    handleSubmit(prepareMaintenanceDto(values), handleReset);
  };

  useEffect(() => {
    if (updateButtons) {
      reset(defaultValues);
    }
  }, [defaultValues]);

  const { options: hostGroupsOptions } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {},
    options: { label: 'name', value: 'groupid' }
  });

  const { options: hostsOptions } = useOptions({
    method: HostMethods.hostGet,
    params: {},
    options: { label: 'name', value: 'hostid' }
  });

  const {
    fields: tagFields,
    append: appendTag,
    remove: removeTag
  } = useFieldArray({
    control,
    name: 'tags'
  });

  const TAG_OPERATORS_OPTIONS = [
    {
      label: t('Exists'),
      value: '4'
    },
    {
      label: t('Equals'),
      value: '1'
    },
    {
      label: t('Contains'),
      value: '0'
    },
    {
      label: t('Does not exists'),
      value: '5'
    },
    {
      label: t('Does not equals'),
      value: '3'
    },
    {
      label: t('Does not contains'),
      value: '2'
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
                    label={t('Maintenance type', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'maintenance_type')}
                    required={false}>
                    <Controller
                      name="maintenance_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('With data collection'),
                              value: '0'
                            },
                            {
                              label: t('Without data collection'),
                              value: '1'
                            }
                          ]}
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
                    label={t('Active since', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'active_since')}
                    required={true}>
                    <Controller
                      name="active_since"
                      control={control}
                      render={({ field }) => <CustomDatePicker {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Active till', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'active_till')}
                    required={true}>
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
                <Col span={12}>
                  <Form.Item label={t('Periods', { ns: 'reports' })} required={true}>
                    <Flex vertical gap={'large'}>
                      <TimePeriods
                        setValue={setValue}
                        defaultData={get(defaultValues, 'timeperiods', [])}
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
                    label={t('Host groups', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'groups')}
                    required={false}>
                    <Controller
                      name="groups"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Hosts', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'hosts')}
                    required={false}>
                    <Controller
                      name="hosts"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={24}>{t('At least one host group or host must be selected.')}</Col>
              </Row>
            </Col>

            <Col span={24}>
              <Row gutter={[0, 0]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Tags', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'tags_evaltype')}
                    required={false}>
                    <Row gutter={[10, 20]}>
                      <Col span={24}>
                        <Form.Item required={true}>
                          <Controller
                            name={'tags_evaltype'}
                            control={control}
                            render={({ field }) => (
                              <CustomRadioButtons
                                {...field}
                                options={[
                                  { label: t('And/Or'), value: '0' },
                                  { label: t('Or'), value: '2' }
                                ]}
                                disabled={readOnly || watch('maintenance_type') == '1'}
                              />
                            )}
                          />
                        </Form.Item>
                      </Col>
                      {tagFields.map((item, index) => {
                        return (
                          <React.Fragment key={`${JSON.stringify(item)}`}>
                            <Col span={8}>
                              <Form.Item
                                {...getValidationStatusForArray(errors, 'tags', index, 'tag')}
                                required={true}>
                                <Controller
                                  name={`tags.${index}.tag`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomInput
                                      {...field}
                                      placeholder={t('Tag', { ns: 'monitoring' })}
                                      disabled={readOnly || watch('maintenance_type') == '1'}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={6}>
                              <Form.Item
                                {...getValidationStatusForArray(errors, 'tags', index, 'operator')}
                                required={true}>
                                <Controller
                                  name={`tags.${index}.operator`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomSelect
                                      options={TAG_OPERATORS_OPTIONS}
                                      {...field}
                                      disabled={readOnly || watch('maintenance_type') == '1'}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={6}>
                              <Form.Item
                                {...getValidationStatusForArray(errors, 'tags', index, 'value')}
                                required={true}>
                                <Controller
                                  name={`tags.${index}.value`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomInput
                                      {...field}
                                      placeholder={t('value', { ns: 'monitoring' })}
                                      disabled={readOnly || watch('maintenance_type') == '1'}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={4}>
                              <Flex align="center" style={{ height: '100%' }}>
                                <CustomButton
                                  danger
                                  size="small"
                                  disabled={readOnly || watch('maintenance_type') == '1'}
                                  onClick={() => removeTag(index)}>
                                  {t('Remove')}
                                </CustomButton>
                              </Flex>
                            </Col>
                          </React.Fragment>
                        );
                      })}
                      <Col span={24}>
                        <CustomButton
                          type="primary"
                          size="small"
                          disabled={readOnly || watch('maintenance_type') == '1'}
                          onClick={() => appendTag({ tag: '', value: '', operator: '0' })}>
                          {t('Add')}
                        </CustomButton>
                      </Col>
                    </Row>
                  </Form.Item>
                </Col>
              </Row>
            </Col>

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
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
