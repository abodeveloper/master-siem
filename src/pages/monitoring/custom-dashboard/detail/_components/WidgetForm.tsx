import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Row } from 'antd';
import { GraphMethods, HostGroupMethods, HostMethods, ItemMethods, MapMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomCheckbox from 'components/form-elements/custom-checkbox/CustomCheckbox';
import CustomInputNumber from 'components/form-elements/custom-input-number/CustomInputNumber';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import { WidgetTypeEnum } from 'enums/widget-type.enum';
import useOptions from 'hooks/api/useOptions';
import useSeverity from 'hooks/options/useSeverity';
import React, { useMemo } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { prepareWidgetDto } from 'services/prepare-data/widget.dto';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

interface PropsInterface {
  defaultValues: any;
  handleSubmit: any;
  handleCancel: any;
}

const WidgetForm: React.FC<PropsInterface> = ({
  defaultValues = {},
  handleSubmit,
  handleCancel
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({
    type: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    rf_rate: '60',

    //problems by severity
    show_type: '0',

    // clock
    time_type: '0',

    //host availability
    layout: '0',

    //item
    show: ['1', '2', '3', '4'],

    //graph classic
    source_type: '0',

    //plain text
    style: '0',

    // action log
    show_lines: 25,
    sort_triggers: '4'
  };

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
    reset();
    handleCancel();
  };

  const onSubmit: SubmitHandler<any> = (values) => {
    handleSubmit(prepareWidgetDto(values));
  };

  // useEffect(() => {
  //   reset(defaultValues);
  // }, [defaultValues]);

  const SEVERITY_OPTIONS = useSeverity();

  const WIDGET_TYPES = [
    {
      value: WidgetTypeEnum.problems,
      label: t('Problems')
    },
    {
      value: WidgetTypeEnum.problemsbysv,
      label: t('Problems by Severity')
    },
    {
      value: WidgetTypeEnum.graph,
      label: t('Graph (classic)')
    },
    {
      value: WidgetTypeEnum.item,
      label: t('Item value')
    },
    {
      value: WidgetTypeEnum.plaintext,
      label: t('Plain Text')
    },
    {
      value: WidgetTypeEnum.systeminfo,
      label: t('System Information')
    },
    {
      value: WidgetTypeEnum.url,
      label: t('URL')
    },
    {
      value: WidgetTypeEnum.hostavail,
      label: t('Host Availability')
    },
    {
      value: WidgetTypeEnum.actionlog,
      label: t('Action Log')
    },
    {
      value: WidgetTypeEnum.clock,
      label: t('Clock')
    },
    {
      value: WidgetTypeEnum.dataover,
      label: t('Data Overview')
    },
    {
      value: WidgetTypeEnum.discovery,
      label: t('Discovery')
    },
    {
      value: WidgetTypeEnum.favgraphs,
      label: t('Favorite Graphs')
    },
    {
      value: WidgetTypeEnum.favmaps,
      label: t('Favorite Maps')
    },
    {
      value: WidgetTypeEnum.geomap,
      label: t('Geo Map')
    },
    {
      value: WidgetTypeEnum.svggraph,
      label: t('Graph')
    },

    {
      value: WidgetTypeEnum.graphprototype,
      label: t('Graph Prototype')
    },

    {
      value: WidgetTypeEnum.map,
      label: t('Map')
    },
    {
      value: WidgetTypeEnum.navtree,
      label: t('Navigation Tree')
    },

    {
      value: WidgetTypeEnum.problemhosts,
      label: t('Problem Hosts')
    },

    {
      value: WidgetTypeEnum.slareport,
      label: t('SLA Report')
    },

    {
      value: WidgetTypeEnum.tophosts,
      label: t('Top Hosts')
    },
    {
      value: WidgetTypeEnum.trigover,
      label: t('Trigger Overview')
    },

    {
      value: WidgetTypeEnum.web,
      label: t('Web')
    }
  ];

  const REFRESH_INTERVAL = [
    {
      label: t('10 seconds'),
      value: '10'
    },
    {
      label: t('30 seconds'),
      value: '30'
    },
    {
      label: t('1 minute'),
      value: '60'
    },
    {
      label: t('2 minutes'),
      value: '120'
    },
    {
      label: t('10 minutes'),
      value: '600'
    },
    {
      label: t('15 minutes'),
      value: '900'
    }
  ];

  const TIME_TYPES = [
    {
      value: '0',
      label: t('Local time')
    },
    {
      value: '1',
      label: t('Server time')
    },
    {
      value: '2',
      label: t('Host time')
    }
  ];

  const INTERFACE_TYPES = [
    {
      value: '1',
      label: t('SIEM agent')
    },
    {
      value: '2',
      label: t('SNMP')
    },
    {
      value: '3',
      label: t('IPMI')
    },
    {
      value: '4',
      label: t('JMX')
    }
  ];

  const SORT_TRIGGERS_OPTIONS = [
    {
      value: '3',
      label: t('Time (ascending)')
    },
    {
      value: '4',
      label: t('Time (descending)')
    },
    {
      value: '5',
      label: t('Type (ascending)')
    },
    {
      value: '6',
      label: t('Type (descending)')
    },
    {
      value: '7',
      label: t('Status (ascending)')
    },
    {
      value: '8',
      label: t('Status (descending)')
    },
    {
      value: '11',
      label: t('Recipient (ascending)')
    },
    {
      value: '12',
      label: t('Recipient (descending)')
    }
  ];

  const { options: hostGroupsOptions } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: { output: ['name', 'groupid'] },
    options: { label: 'name', value: 'groupid' }
  });

  const { options: hostsOptions } = useOptions({
    method: HostMethods.hostGet,
    params: { output: ['name', 'hostid'] },
    options: { label: 'name', value: 'hostid' }
  });

  const { options: mapOptions } = useOptions({
    method: MapMethods.mapGet,
    params: { output: ['name', 'sysmapid'] },
    options: { label: 'name', value: 'sysmapid' }
  });

  const { data: itemsData } = useOptions({
    method: ItemMethods.itemGet,
    params: { output: ['name', 'itemid'], selectHosts: 'extend' },
    options: { label: 'name', value: 'itemid' }
  });

  const ITEM_OPTIONS = useMemo(() => {
    return itemsData?.map((item) => ({
      label: `${item.hosts[0].name}: ${item.name}`,
      value: item.itemid
    }));
  }, [itemsData]);

  const { data: graphData } = useOptions({
    method: GraphMethods.graphGet,
    params: { output: ['name', 'graphid'], selectHosts: 'extend' },
    options: { label: 'name', value: 'graphid' }
  });

  const GRAPH_OPTIONS = useMemo(() => {
    return graphData?.map((graph) => ({
      label: `${graph.hosts[0].name}: ${graph.name}`,
      value: graph.graphid
    }));
  }, [graphData]);

  return (
    <Form
      layout="vertical"
      className="create-form"
      name="create-form"
      size="large"
      onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'} style={{ marginTop: '30px' }}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item label={t('Type')} {...getValidationStatus(errors, 'type')} required={true}>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => <CustomSelect {...field} options={WIDGET_TYPES} />}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={t('Refresh interval')}
                {...getValidationStatus(errors, 'rf_rate')}
                required={false}>
                <Controller
                  name="rf_rate"
                  control={control}
                  render={({ field }) => <CustomSelect {...field} options={REFRESH_INTERVAL} />}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={t('Name')}
                {...getValidationStatus(errors, 'name')}
                required={false}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} />}
                />
              </Form.Item>
            </Col>

            {watch('type') === WidgetTypeEnum.problemsbysv && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Host groups')}
                    {...getValidationStatus(errors, 'groupids')}
                    required={false}>
                    <Controller
                      name="groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Exclude host groups')}
                    {...getValidationStatus(errors, 'exclude_groupids')}
                    required={false}>
                    <Controller
                      name="exclude_groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Hosts')}
                    {...getValidationStatus(errors, 'hostids')}
                    required={false}>
                    <Controller
                      name="hostids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Problem')}
                    {...getValidationStatus(errors, 'problem')}
                    required={false}>
                    <Controller
                      name="problem"
                      control={control}
                      render={({ field }) => <CustomInput {...field} />}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item label={t('Show type')} required={false}>
                    <Controller
                      name="show_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Host groups'),
                              value: '0'
                            },
                            {
                              label: t('Totals'),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item label={t('Severity')} required={false}>
                    <Controller
                      name="severities"
                      control={control}
                      render={({ field }) => (
                        <CustomCheckboxGroup {...field} options={SEVERITY_OPTIONS} />
                      )}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.actionlog && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Sort entries by')}
                    {...getValidationStatus(errors, 'sort_triggers')}
                    required={false}>
                    <Controller
                      name="sort_triggers"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={SORT_TRIGGERS_OPTIONS} />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Show lines')}
                    {...getValidationStatus(errors, 'show_lines')}
                    required={true}>
                    <Controller
                      name="show_lines"
                      control={control}
                      render={({ field }) => <CustomInputNumber {...field} />}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.clock && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Time type')}
                    {...getValidationStatus(errors, 'time_type')}
                    required={false}>
                    <Controller
                      name="time_type"
                      control={control}
                      render={({ field }) => <CustomSelect {...field} options={TIME_TYPES} />}
                    />
                  </Form.Item>
                </Col>
                {watch('time_type') === '2' && (
                  <Col span={12}>
                    <Form.Item
                      label={t('Item')}
                      {...getValidationStatus(errors, 'itemid')}
                      required={true}>
                      <Controller
                        name="itemid"
                        control={control}
                        render={({ field }) => <CustomSelect {...field} options={ITEM_OPTIONS} />}
                      />
                    </Form.Item>
                  </Col>
                )}
              </>
            )}

            {watch('type') === WidgetTypeEnum.hostavail && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Host groups')}
                    {...getValidationStatus(errors, 'groupids')}
                    required={false}>
                    <Controller
                      name="groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    label={t('Interface type')}
                    {...getValidationStatus(errors, 'interface_type')}
                    required={false}>
                    <Controller
                      name="interface_type"
                      control={control}
                      render={({ field }) => (
                        <CustomCheckboxGroup span={12} {...field} options={INTERFACE_TYPES} />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Layout')}
                    {...getValidationStatus(errors, 'layout')}
                    required={false}>
                    <Controller
                      name="layout"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Horizontal'),
                              value: '0'
                            },
                            {
                              label: t('Vertical'),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Show hosts in maintenance')}
                    {...getValidationStatus(errors, 'maintenance')}
                    required={false}>
                    <Controller
                      name="maintenance"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} />}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.problems && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Host groups')}
                    {...getValidationStatus(errors, 'groupids')}
                    required={false}>
                    <Controller
                      name="groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Exclude host groups')}
                    {...getValidationStatus(errors, 'exclude_groupids')}
                    required={false}>
                    <Controller
                      name="exclude_groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Hosts')}
                    {...getValidationStatus(errors, 'hostids')}
                    required={false}>
                    <Controller
                      name="hostids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Problem')}
                    {...getValidationStatus(errors, 'problem')}
                    required={false}>
                    <Controller
                      name="problem"
                      control={control}
                      render={({ field }) => <CustomInput {...field} />}
                    />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    label={t('Severity')}
                    {...getValidationStatus(errors, 'severities')}
                    required={false}>
                    <Controller
                      name="severities"
                      control={control}
                      render={({ field }) => (
                        <CustomCheckboxGroup {...field} options={SEVERITY_OPTIONS} />
                      )}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.item && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Item')}
                    {...getValidationStatus(errors, 'itemid')}
                    required={true}>
                    <Controller
                      name="itemid"
                      control={control}
                      render={({ field }) => <CustomSelect {...field} options={ITEM_OPTIONS} />}
                    />
                  </Form.Item>
                </Col>

                {/* <Col span={24}>
                  <Form.Item
                    label={t('Show' )}
                    {...getValidationStatus(errors, 'show')}
                    required={true}>
                    <Controller
                      name="show"
                      control={control}
                      render={({ field }) => (
                        <CustomCheckboxGroup {...field} span={12} options={ITEM_SHOW_TYPES} />
                      )}
                    />
                  </Form.Item>
                </Col> */}
              </>
            )}

            {watch('type') === WidgetTypeEnum.plaintext && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Items')}
                    {...getValidationStatus(errors, 'itemids')}
                    required={true}>
                    <Controller
                      name="itemids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={ITEM_OPTIONS} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label={t('Items location')} required={false}>
                    <Controller
                      name="style"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Left'),
                              value: '0'
                            },
                            {
                              label: t('Top'),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.graph && (
              <>
                <Col span={12}>
                  <Form.Item label={t('Source type')} required={false}>
                    <Controller
                      name="source_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Graph'),
                              value: '0'
                            },
                            {
                              label: t('Simple graph'),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>

                {watch('source_type') === '1' ? (
                  <Col span={12}>
                    <Form.Item
                      label={t('Item')}
                      {...getValidationStatus(errors, 'itemid')}
                      required={true}>
                      <Controller
                        name="itemid"
                        control={control}
                        render={({ field }) => <CustomSelect {...field} options={ITEM_OPTIONS} />}
                      />
                    </Form.Item>
                  </Col>
                ) : (
                  <Col span={12}>
                    <Form.Item
                      label={t('Graph')}
                      {...getValidationStatus(errors, 'graphid')}
                      required={true}>
                      <Controller
                        name="graphid"
                        control={control}
                        render={({ field }) => <CustomSelect {...field} options={GRAPH_OPTIONS} />}
                      />
                    </Form.Item>
                  </Col>
                )}
              </>
            )}

            {watch('type') === WidgetTypeEnum.map && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Map')}
                    {...getValidationStatus(errors, 'sysmapid')}
                    required={true}>
                    <Controller
                      name="sysmapid"
                      control={control}
                      render={({ field }) => <CustomSelect {...field} options={mapOptions} />}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.url && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('URL')}
                    {...getValidationStatus(errors, 'url')}
                    required={true}>
                    <Controller
                      name="url"
                      control={control}
                      render={({ field }) => <CustomInput {...field} />}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.problemhosts && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Host groups')}
                    {...getValidationStatus(errors, 'groupids')}
                    required={false}>
                    <Controller
                      name="groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Exclude host groups')}
                    {...getValidationStatus(errors, 'exclude_groupids')}
                    required={false}>
                    <Controller
                      name="exclude_groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Hosts')}
                    {...getValidationStatus(errors, 'hostids')}
                    required={false}>
                    <Controller
                      name="hostids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Problem')}
                    {...getValidationStatus(errors, 'problem')}
                    required={false}>
                    <Controller
                      name="problem"
                      control={control}
                      render={({ field }) => <CustomInput {...field} />}
                    />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item
                    label={t('Severity')}
                    {...getValidationStatus(errors, 'severities')}
                    required={false}>
                    <Controller
                      name="severities"
                      control={control}
                      render={({ field }) => (
                        <CustomCheckboxGroup {...field} options={SEVERITY_OPTIONS} />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Show suppressed problems')}
                    {...getValidationStatus(errors, 'show_suppressed')}
                    required={false}>
                    <Controller
                      name="show_suppressed"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} />}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Hide groups without problems')}
                    {...getValidationStatus(errors, 'hide_empty_groups')}
                    required={false}>
                    <Controller
                      name="hide_empty_groups"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} />}
                    />
                  </Form.Item>
                </Col>
              </>
            )}

            {watch('type') === WidgetTypeEnum.problemhosts && (
              <>
                <Col span={12}>
                  <Form.Item
                    label={t('Host groups')}
                    {...getValidationStatus(errors, 'groupids')}
                    required={false}>
                    <Controller
                      name="groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Exclude host groups')}
                    {...getValidationStatus(errors, 'exclude_groupids')}
                    required={false}>
                    <Controller
                      name="exclude_groupids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Hosts')}
                    {...getValidationStatus(errors, 'hostids')}
                    required={false}>
                    <Controller
                      name="hostids"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={hostsOptions} mode="multiple" />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={12}>
                  <Form.Item
                    label={t('Show hosts in maintenance')}
                    {...getValidationStatus(errors, 'maintenance')}
                    required={false}>
                    <Controller
                      name="maintenance"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} />}
                    />
                  </Form.Item>
                </Col>
              </>
            )}
          </Row>

          <Form.Item>
            <Flex align="center" justify="end" gap="10px">
              <>
                <CustomButton htmlType="button" onClick={handleReset}>
                  {t('Cancel')}
                </CustomButton>
                <CustomButton type="primary" htmlType="submit">
                  {t('Save')}
                </CustomButton>
              </>
            </Flex>
          </Form.Item>
        </Flex>
      </FormProvider>
    </Form>
  );
};

export default WidgetForm;
