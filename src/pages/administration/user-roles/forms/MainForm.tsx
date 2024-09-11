import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckbox from 'components/form-elements/custom-checkbox/CustomCheckbox';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import { UserRoleFormInterface } from 'interfaces/api/user-role.interface';
import { MainFormInterface } from 'interfaces/common/main-form.interface';
import React, { useEffect } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareUserRoleDto } from 'services/prepare-data/user-role.dto';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const MainForm: React.FC<MainFormInterface<UserRoleFormInterface>> = ({
  defaultValues = {},
  handleSubmit,
  actionLoading = false,
  readOnly = false,
  isClone = false,
  updateButtons
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    name: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    type: '1',
    ui_default_access: true,
    actions_default_access: true,
    api_access: true,
    api_mode: '1'
  };

  const methods = useForm<UserRoleFormInterface>({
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

  const onSubmit: SubmitHandler<UserRoleFormInterface> = (values) => {
    handleSubmit(prepareUserRoleDto(values), handleReset);
  };

  const { data: apiMethods } = useOptions({
    method: 'role.api_methods',
    params: {}
  });

  useEffect(() => {
    const type = watch('type');

    if (type === '1') {
      // monitoring
      setValue('monitoring.dashboard', true);
      setValue('monitoring.hosts', true);
      setValue('monitoring.maps', true);
      setValue('monitoring.problems', true);
      setValue('monitoring.latest_data', true);
      setValue('monitoring.discovery', false);
      //services
      setValue('services.services', true);
      setValue('services.sla', false);
      setValue('services.actions', false);
      setValue('services.sla_report', true);
      //inventory
      setValue('inventory.overview', true);
      setValue('inventory.hosts', true);
      //reports
      setValue('reports.system_info', false);
      setValue('reports.top_triggers', true);
      setValue('reports.scheduled_reports', false);
      setValue('reports.availability_report', true);
      setValue('reports.notifications', false);
      setValue('reports.audit', false);
      setValue('reports.action_log', false);
      //configuration
      setValue('configuration.host_groups', false);
      setValue('configuration.templates', false);
      setValue('configuration.hosts', false);
      setValue('configuration.maintenance', false);
      setValue('configuration.actions', false);
      setValue('configuration.discovery', false);
      setValue('configuration.event_correlation', false);
      //administration
      setValue('administration.general', false);
      setValue('administration.proxies', false);
      setValue('administration.authentication', false);
      setValue('administration.user_groups', false);
      setValue('administration.user_roles', false);
      setValue('administration.users', false);
      setValue('administration.media_types', false);
      setValue('administration.scripts', false);
      setValue('administration.queue', false);

      //ACTIONS

      setValue('actions.edit_dashboards', true);
      setValue('actions.edit_maps', true);
      setValue('actions.add_problem_comments', true);
      setValue('actions.change_severity', true);
      setValue('actions.acknowledge_problems', true);
      setValue('actions.close_problems', true);
      setValue('actions.execute_scripts', true);
      setValue('actions.manage_api_tokens', true);
      setValue('actions.edit_maintenance', false);
      setValue('actions.manage_scheduled_reports', false);
      setValue('actions.manage_sla', false);
    } else if (type === '2') {
      // monitoring
      setValue('monitoring.dashboard', true);
      setValue('monitoring.hosts', true);
      setValue('monitoring.maps', true);
      setValue('monitoring.problems', true);
      setValue('monitoring.latest_data', true);
      setValue('monitoring.discovery', true);
      //services
      setValue('services.services', true);
      setValue('services.sla', true);
      setValue('services.actions', true);
      setValue('services.sla_report', true);
      //inventory
      setValue('inventory.overview', true);
      setValue('inventory.hosts', true);
      //reports
      setValue('reports.system_info', false);
      setValue('reports.top_triggers', true);
      setValue('reports.scheduled_reports', true);
      setValue('reports.availability_report', true);
      setValue('reports.notifications', true);
      setValue('reports.audit', false);
      setValue('reports.action_log', false);
      //configuration
      setValue('configuration.host_groups', true);
      setValue('configuration.templates', true);
      setValue('configuration.hosts', true);
      setValue('configuration.maintenance', true);
      setValue('configuration.actions', true);
      setValue('configuration.discovery', true);
      setValue('configuration.event_correlation', false);
      //administration
      setValue('administration.general', false);
      setValue('administration.proxies', false);
      setValue('administration.authentication', false);
      setValue('administration.user_groups', false);
      setValue('administration.user_roles', false);
      setValue('administration.users', false);
      setValue('administration.media_types', false);
      setValue('administration.scripts', false);
      setValue('administration.queue', false);

      //ACTIONS

      setValue('actions.edit_dashboards', true);
      setValue('actions.edit_maps', true);
      setValue('actions.add_problem_comments', true);
      setValue('actions.change_severity', true);
      setValue('actions.acknowledge_problems', true);
      setValue('actions.close_problems', true);
      setValue('actions.execute_scripts', true);
      setValue('actions.manage_api_tokens', true);
      setValue('actions.edit_maintenance', true);
      setValue('actions.manage_scheduled_reports', true);
      setValue('actions.manage_sla', true);
    } else {
      // monitoring
      setValue('monitoring.dashboard', true);
      setValue('monitoring.hosts', true);
      setValue('monitoring.maps', true);
      setValue('monitoring.problems', true);
      setValue('monitoring.latest_data', true);
      setValue('monitoring.discovery', true);
      //services
      setValue('services.services', true);
      setValue('services.sla', true);
      setValue('services.actions', true);
      setValue('services.sla_report', true);
      //inventory
      setValue('inventory.overview', true);
      setValue('inventory.hosts', true);
      //reports
      setValue('reports.system_info', true);
      setValue('reports.top_triggers', true);
      setValue('reports.scheduled_reports', true);
      setValue('reports.availability_report', true);
      setValue('reports.notifications', true);
      setValue('reports.audit', true);
      setValue('reports.action_log', true);
      //configuration
      setValue('configuration.host_groups', true);
      setValue('configuration.templates', true);
      setValue('configuration.hosts', true);
      setValue('configuration.maintenance', true);
      setValue('configuration.actions', true);
      setValue('configuration.discovery', true);
      setValue('configuration.event_correlation', true);
      //administration
      setValue('administration.general', true);
      setValue('administration.proxies', true);
      setValue('administration.authentication', true);
      setValue('administration.user_groups', true);
      setValue('administration.user_roles', true);
      setValue('administration.users', true);
      setValue('administration.media_types', true);
      setValue('administration.scripts', true);
      setValue('administration.queue', true);

      //ACTIONS

      setValue('actions.edit_dashboards', true);
      setValue('actions.edit_maps', true);
      setValue('actions.add_problem_comments', true);
      setValue('actions.change_severity', true);
      setValue('actions.acknowledge_problems', true);
      setValue('actions.close_problems', true);
      setValue('actions.execute_scripts', true);
      setValue('actions.manage_api_tokens', true);
      setValue('actions.edit_maintenance', true);
      setValue('actions.manage_scheduled_reports', true);
      setValue('actions.manage_sla', true);
    }
  }, [watch('type')]);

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
          <Flex vertical gap={'20px'}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Name', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'name')}
                  required={true}>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('User type', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'type')}
                  required={true}>
                  <Controller
                    name="type"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={[
                          {
                            label: t('User', { ns: 'administration' }),
                            value: '1'
                          },
                          {
                            label: t('Admin', { ns: 'administration' }),
                            value: '2'
                          },
                          {
                            label: t('Super admin', { ns: 'administration' }),
                            value: '3'
                          }
                        ]}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Flex vertical gap={'20px'}>
              <Typography.Title level={4}>
                {t('Access to UI elements', { ns: 'administration' })}
              </Typography.Title>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Monitoring', { ns: 'administration' })} required={false}>
                    <Row gutter={[5, 5]}>
                      <Col span={8}>
                        <Controller
                          name={'monitoring.dashboard'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Dashboard')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'monitoring.hosts'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Hosts')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'monitoring.maps'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Maps')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'monitoring.problems'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Problems')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'monitoring.latest_data'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Latest data')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'monitoring.discovery'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Discovery')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                    </Row>
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Services', { ns: 'administration' })} required={false}>
                    <Row gutter={[5, 5]}>
                      <Col span={8}>
                        <Controller
                          name={'services.services'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Services')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'services.sla'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('SLA')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'services.actions'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Service actions')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'services.sla_report'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('SLA report')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                    </Row>
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Inventory', { ns: 'administration' })} required={false}>
                    <Row gutter={[5, 5]}>
                      <Col span={8}>
                        <Controller
                          name={'inventory.overview'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Overview')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'inventory.hosts'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Hosts')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                    </Row>
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Reports', { ns: 'administration' })} required={false}>
                    <Row gutter={[5, 5]}>
                      <Col span={8}>
                        <Controller
                          name={'reports.system_info'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('System information')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'reports.top_triggers'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Top triggers 100')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'reports.notifications'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Notifications')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'reports.scheduled_reports'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Scheduled reports')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'reports.audit'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Audit')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'reports.availability_report'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox {...field} checked={field.value}>
                              {t('Availability report')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'reports.action_log'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Action log')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                    </Row>
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Configuration', { ns: 'administration' })} required={false}>
                    <Row gutter={[5, 5]}>
                      <Col span={8}>
                        <Controller
                          name={'configuration.host_groups'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Host groups')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'configuration.maintenance'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Maintenance')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'configuration.discovery'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Discovery')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'configuration.templates'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Templates')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'configuration.actions'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Actions')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'configuration.hosts'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={watch('type') === '1' && true}>
                              {t('Hosts')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'configuration.event_correlation'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Event correlation')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                    </Row>
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item label={t('Administration', { ns: 'administration' })} required={false}>
                    <Row gutter={[5, 5]}>
                      <Col span={8}>
                        <Controller
                          name={'administration.general'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('General')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.user_groups'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('User groups')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.media_types'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Media types')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.proxies'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Proxies')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.user_roles'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('User roles')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.scripts'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Scripts')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.authentication'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Authentication')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.users'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Users')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                      <Col span={8}>
                        <Controller
                          name={'administration.queue'}
                          control={control}
                          render={({ field }) => (
                            <CustomCheckbox
                              {...field}
                              checked={field.value}
                              disabled={(watch('type') === '1' || watch('type') === '2') && true}>
                              {t('Queue')}
                            </CustomCheckbox>
                          )}
                        />
                      </Col>
                    </Row>
                  </Form.Item>
                </Col>
              </Row>
              <Typography.Text>
                {t('At least one UI element must be checked.', { ns: 'administration' })}
              </Typography.Text>
            </Flex>

            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Default access to new UI elements', { ns: 'administration' })}
                  {...getValidationStatus(errors, 'ui_default_access')}
                  required={false}>
                  <Controller
                    name="ui_default_access"
                    control={control}
                    render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>

            <Flex vertical gap={'20px'}>
              <Typography.Title level={4}>
                {t('Access to API', { ns: 'administration' })}
              </Typography.Title>

              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Enabled', { ns: 'administration' })}
                    {...getValidationStatus(errors, 'api_access')}
                    required={false}>
                    <Controller
                      name="api_access"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('API methods', { ns: 'administration' })}
                    {...getValidationStatus(errors, 'api_mode')}
                    required={false}>
                    <Controller
                      name="api_mode"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            { label: t('Allow list', { ns: 'administration' }), value: '1' },
                            { label: t('Deny list', { ns: 'administration' }), value: '0' }
                          ]}
                          disabled={watch('api_access') === false || readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('API methods', { ns: 'administration' })}
                    {...getValidationStatus(errors, 'api')}
                    required={false}>
                    <Controller
                      name="api"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          //@ts-ignore
                          options={apiMethods.map((item) => ({ label: item, value: item }))}
                          mode="multiple"
                          disabled={watch('api_access') === false || readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Flex>

            <Flex vertical gap={'20px'}>
              <Typography.Title level={4}>
                {t('Access to actions', { ns: 'administration' })}
              </Typography.Title>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Row gutter={[5, 5]}>
                    <Col span={8}>
                      <Controller
                        name={'actions.edit_dashboards'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Create and edit dashboards')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.edit_maps'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Create and edit maps')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.edit_maintenance'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox
                            {...field}
                            checked={field.value}
                            disabled={watch('type') === '1' && true}>
                            {t('Create and edit maintenance')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.add_problem_comments'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Add problem comments')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.change_severity'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Change severity')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.acknowledge_problems'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Acknowledge problems')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.close_problems'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Close problems')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.execute_scripts'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Execute scripts')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.manage_api_tokens'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox {...field} checked={field.value}>
                            {t('Manage API tokens')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.manage_scheduled_reports'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox
                            {...field}
                            checked={field.value}
                            disabled={watch('type') === '1' && true}>
                            {t('Manage scheduled reports')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                    <Col span={8}>
                      <Controller
                        name={'actions.manage_sla'}
                        control={control}
                        render={({ field }) => (
                          <CustomCheckbox
                            {...field}
                            checked={field.value}
                            disabled={watch('type') === '1' && true}>
                            {t('Manage SLA')}
                          </CustomCheckbox>
                        )}
                      />
                    </Col>
                  </Row>
                </Col>
              </Row>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Default access to new actions', { ns: 'administration' })}
                    {...getValidationStatus(errors, 'actions_default_access')}
                    required={false}>
                    <Controller
                      name="actions_default_access"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Flex>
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
