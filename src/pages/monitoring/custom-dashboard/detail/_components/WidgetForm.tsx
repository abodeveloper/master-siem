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
      label: t('Problems', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.problemsbysv,
      label: t('Problems by Severity', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.graph,
      label: t('Graph (classic)', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.item,
      label: t('Item value', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.plaintext,
      label: t('Plain Text', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.systeminfo,
      label: t('System Information', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.url,
      label: t('URL', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.hostavail,
      label: t('Host Availability', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.actionlog,
      label: t('Action Log', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.clock,
      label: t('Clock', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.dataover,
      label: t('Data Overview', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.discovery,
      label: t('Discovery', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.favgraphs,
      label: t('Favorite Graphs', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.favmaps,
      label: t('Favorite Maps', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.geomap,
      label: t('Geo Map', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.svggraph,
      label: t('Graph', { ns: 'monitoring' })
    },

    {
      value: WidgetTypeEnum.graphprototype,
      label: t('Graph Prototype', { ns: 'monitoring' })
    },

    {
      value: WidgetTypeEnum.map,
      label: t('Map', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.navtree,
      label: t('Navigation Tree', { ns: 'monitoring' })
    },

    {
      value: WidgetTypeEnum.problemhosts,
      label: t('Problem Hosts', { ns: 'monitoring' })
    },

    {
      value: WidgetTypeEnum.slareport,
      label: t('SLA Report', { ns: 'monitoring' })
    },

    {
      value: WidgetTypeEnum.tophosts,
      label: t('Top Hosts', { ns: 'monitoring' })
    },
    {
      value: WidgetTypeEnum.trigover,
      label: t('Trigger Overview', { ns: 'monitoring' })
    },

    {
      value: WidgetTypeEnum.web,
      label: t('Web', { ns: 'monitoring' })
    }
  ];

  const REFRESH_INTERVAL = [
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
      label: t('15 minutes', { ns: 'monitoring' }),
      value: '900'
    }
  ];

  const TIME_TYPES = [
    {
      value: '0',
      label: t('Local time', { ns: 'monitoring' })
    },
    {
      value: '1',
      label: t('Server time', { ns: 'monitoring' })
    },
    {
      value: '2',
      label: t('Host time', { ns: 'monitoring' })
    }
  ];

  const INTERFACE_TYPES = [
    {
      value: '1',
      label: t('SIEM agent', { ns: 'monitoring' })
    },
    {
      value: '2',
      label: t('SNMP', { ns: 'monitoring' })
    },
    {
      value: '3',
      label: t('IPMI', { ns: 'monitoring' })
    },
    {
      value: '4',
      label: t('JMX', { ns: 'monitoring' })
    }
  ];

  const SORT_TRIGGERS_OPTIONS = [
    {
      value: '3',
      label: t('Time (ascending)', { ns: 'monitoring' })
    },
    {
      value: '4',
      label: t('Time (descending)', { ns: 'monitoring' })
    },
    {
      value: '5',
      label: t('Type (ascending)', { ns: 'monitoring' })
    },
    {
      value: '6',
      label: t('Type (descending)', { ns: 'monitoring' })
    },
    {
      value: '7',
      label: t('Status (ascending)', { ns: 'monitoring' })
    },
    {
      value: '8',
      label: t('Status (descending)', { ns: 'monitoring' })
    },
    {
      value: '11',
      label: t('Recipient (ascending)', { ns: 'monitoring' })
    },
    {
      value: '12',
      label: t('Recipient (descending)', { ns: 'monitoring' })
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
              <Form.Item
                label={t('Type', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'type')}
                required={true}>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => <CustomSelect {...field} options={WIDGET_TYPES} />}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                label={t('Refresh interval', { ns: 'monitoring' })}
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
                label={t('Name', { ns: 'monitoring' })}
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
                    label={t('Host groups', { ns: 'monitoring' })}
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
                    label={t('Exclude host groups', { ns: 'monitoring' })}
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
                    label={t('Hosts', { ns: 'monitoring' })}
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
                    label={t('Problem', { ns: 'monitoring' })}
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
                  <Form.Item label={t('Show type', { ns: 'monitoring' })} required={false}>
                    <Controller
                      name="show_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Host groups', { ns: 'monitoring' }),
                              value: '0'
                            },
                            {
                              label: t('Totals', { ns: 'monitoring' }),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>

                <Col span={24}>
                  <Form.Item label={t('Severity', { ns: 'monitoring' })} required={false}>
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
                    label={t('Sort entries by', { ns: 'monitoring' })}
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
                    label={t('Show lines', { ns: 'monitoring' })}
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
                    label={t('Time type', { ns: 'monitoring' })}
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
                      label={t('Item', { ns: 'monitoring' })}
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
                    label={t('Host groups', { ns: 'monitoring' })}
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
                    label={t('Interface type', { ns: 'monitoring' })}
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
                    label={t('Layout', { ns: 'monitoring' })}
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
                              label: t('Horizontal', { ns: 'monitoring' }),
                              value: '0'
                            },
                            {
                              label: t('Vertical', { ns: 'monitoring' }),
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
                    label={t('Show hosts in maintenance', { ns: 'monitoring' })}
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
                    label={t('Host groups', { ns: 'monitoring' })}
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
                    label={t('Exclude host groups', { ns: 'monitoring' })}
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
                    label={t('Hosts', { ns: 'monitoring' })}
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
                    label={t('Problem', { ns: 'monitoring' })}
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
                    label={t('Severity', { ns: 'monitoring' })}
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
                    label={t('Item', { ns: 'monitoring' })}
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
                    label={t('Show', { ns: 'monitoring' })}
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
                    label={t('Items', { ns: 'monitoring' })}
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
              </>
            )}

            {watch('type') === WidgetTypeEnum.graph && (
              <>
                <Col span={12}>
                  <Form.Item label={t('Source type', { ns: 'monitoring' })} required={false}>
                    <Controller
                      name="source_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Graph', { ns: 'monitoring' }),
                              value: '0'
                            },
                            {
                              label: t('Simple graph', { ns: 'monitoring' }),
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
                      label={t('Item', { ns: 'monitoring' })}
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
                      label={t('Graph', { ns: 'monitoring' })}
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
                    label={t('Map', { ns: 'monitoring' })}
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
                    label={t('URL', { ns: 'monitoring' })}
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
                    label={t('Host groups', { ns: 'monitoring' })}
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
                    label={t('Exclude host groups', { ns: 'monitoring' })}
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
                    label={t('Hosts', { ns: 'monitoring' })}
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
                    label={t('Problem', { ns: 'monitoring' })}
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
                    label={t('Severity', { ns: 'monitoring' })}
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
                    label={t('Show suppressed problems', { ns: 'monitoring' })}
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
                    label={t('Hide groups without problems', { ns: 'monitoring' })}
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
                    label={t('Host groups', { ns: 'monitoring' })}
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
                    label={t('Exclude host groups', { ns: 'monitoring' })}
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
                    label={t('Hosts', { ns: 'monitoring' })}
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
                    label={t('Show hosts in maintenance', { ns: 'monitoring' })}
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
