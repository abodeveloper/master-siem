import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Flex, Form, Modal, Row, Table, Typography } from 'antd';
import { HostGroupMethods, HostMethods, TriggerMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelectWithFilter from 'components/form-elements/custom-select-with-filter/CustomSelectWithFilter';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import useSeverity from 'hooks/options/useSeverity';
import { t } from 'i18next';
import { get } from 'lodash';
import { SeverityTag } from 'pages/monitoring/problems/useProblemsColumns';
import { useEffect, useMemo, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { getLabelFromValue, getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const Conditions = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
  const [data, setData] = useState<any[]>(defaultData);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setIsModalVisible(true);
  };

  const handleDelete = (index: number) => {
    setData((prevData) => prevData.filter((_, i) => i !== index));
  };

  const handleSubmitFunc = (values: any) => {
    if (editingIndex !== null) {
      handleUpdate(values);
    } else {
      handleAdd(values);
    }
    setEditingIndex(null);
  };

  const handleUpdate = (values: any) => {
    setData((prevData) => prevData.map((item, i) => (i === editingIndex ? values : item)));
    setIsModalVisible(false);
  };

  const handleAdd = (values: any) => {
    setData((prevData) => [...prevData, { ...values }]);
    setIsModalVisible(false);
  };

  const openAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(true);
  };

  const closeAddModal = () => {
    setEditingIndex(null);
    setIsModalVisible(false);
  };

  const columns = [
    {
      title: t('Type', { ns: 'reports' }),
      dataIndex: 'type',
      render: (name: string, item: Record<string, any>) => {
        const type = get(item, 'type');
        const operator = get(item, 'operator');
        const groupid = get(item, 'groupid');
        const oldtag = get(item, 'oldtag');
        const newtag = get(item, 'newtag');
        const tag = get(item, 'tag');
        const value = get(item, 'value');

        switch (type) {
          case '0':
          case '1':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(CONDITION_TYPE_OPTIONS, type)}{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, operator)} {tag}
              </Typography.Text>
            );
          case '2':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {getLabelFromValue(CONDITION_TYPE_OPTIONS, type)}{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, operator)}{' '}
                <Typography.Text italic>
                  {getLabelFromValue(HOST_GROUP_OPTIONS, groupid)}
                </Typography.Text>
              </Typography.Text>
            );
          case '3':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {t('Value of old event tag')} <Typography.Text italic>{oldtag}</Typography.Text>{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)} {t('value of new event tag')}{' '}
                <Typography.Text italic>{newtag}</Typography.Text>
              </Typography.Text>
            );
          case '4':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {t('Value of old event tag')} <Typography.Text italic>{tag}</Typography.Text>{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)}{' '}
                <Typography.Text italic>{value}</Typography.Text>
              </Typography.Text>
            );
          case '5':
            return (
              <Typography.Text style={{ display: 'block' }}>
                {t('Value of new event tag')} <Typography.Text italic>{tag}</Typography.Text>{' '}
                {getLabelFromValue(OPERATOR_TYPE_OPTIONS, type)}{' '}
                <Typography.Text italic>{value}</Typography.Text>
              </Typography.Text>
            );
        }
      }
    },
    {
      title: t('Actions', { ns: 'reports' }),
      width: '100px',
      render: (_, record: any, index: number) => (
        <Flex gap={'middle'}>
          <Button size="small" onClick={() => handleEdit(index)}>
            {t('Edit')}
          </Button>
          <Button size="small" danger onClick={() => handleDelete(index)}>
            {t('Delete')}
          </Button>
        </Flex>
      )
    }
  ];

  useEffect(() => {
    const updatedData = [...data];
    setValue('conditions', updatedData);
  }, [data]);

  /// form

  const defaultValues = editingIndex !== null ? data[editingIndex] : null;

  const validationSchema = yup.object().shape({
    type: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    type: '0',
    operator: '0'
  };

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues, ...defaultValues },
    resolver
  });

  const {
    control,
    formState: { errors },
    reset,
    watch,
    handleSubmit
  } = methods;

  const handleReset = () => {
    reset({});
  };

  const onSubmitHandler: SubmitHandler<any> = (values) => {
    handleSubmitFunc(values);
    handleReset();
  };

  // Operator turlari
  const OPERATOR_TYPES = {
    equals: { label: t('equals'), value: '0' },
    notEquals: { label: t('does not equal'), value: '1' },
    contains: { label: t('contains'), value: '2' },
    notContains: { label: t('does not contain'), value: '3' },
    in: { label: t('in'), value: '4' },
    greaterThanOrEquals: { label: t('is greater than or equals'), value: '5' },
    lessThanOrEquals: { label: t('is less than or equals'), value: '6' },
    notIn: { label: t('not in'), value: '7' },
    matches: { label: t('matches'), value: '8' },
    notMatches: { label: t('does not match'), value: '9' },
    yes: { label: t('Yes'), value: '10' },
    no: { label: t('No'), value: '11' }
  };

  // Muayyan tur uchun mos operatorlarni olish
  const getConditionOperators = (keys: string[]) => {
    return keys.map((key) => OPERATOR_TYPES[key])?.filter(Boolean); // `undefined` qiymatlarni olib tashlaydi
  };

  const OPERATOR_TYPE_OPTIONS = useMemo(() => {
    switch (Number(watch('type'))) {
      case 0: // Host group
      case 1: // Host
      case 2: // Trigger
      case 3: // Event name
      case 4: // Trigger severity
      case 6: // Time period
      case 13: // Host template
        return getConditionOperators(['equals', 'notEquals']);

      case 16: // Problem is suppressed
        return getConditionOperators(['yes', 'no']);

      case 25: // Event tag
      case 26: // Event tag value
        return getConditionOperators(['equals', 'notEquals', 'contains', 'notContains']);

      case 7: // Host IP
      case 8: // Discovered service type
      case 9: // Discovered service port
      case 10: // Discovery status
      case 11: // Uptime or downtime duration
      case 12: // Received value
      case 18: // Discovery rule
      case 19: // Discovery check
      case 20: // Proxy
      case 21: // Discovery object
      case 22: // Host name
      case 24: // Host metadata
        return getConditionOperators([
          'equals',
          'notEquals',
          'contains',
          'notContains',
          'greaterThanOrEquals',
          'lessThanOrEquals'
        ]);

      case 23: // Event type
      case 27: // Service
      case 28: // Service name
        return getConditionOperators([
          'equals',
          'notEquals',
          'contains',
          'notContains',
          'in',
          'notIn'
        ]);

      default:
        return [];
    }
  }, [watch('type')]);

  const CONDITION_TYPES: Record<number, { label: string; value: string }[]> = {
    0: [
      { label: t('Host group'), value: '0' },
      { label: t('Host'), value: '1' },
      { label: t('Trigger'), value: '2' },
      { label: t('Trigger name'), value: '3' },
      { label: t('Trigger severity'), value: '4' },
      { label: t('Time period'), value: '6' },
      { label: t('Host template'), value: '13' },
      { label: t('Problem is suppressed'), value: '16' },
      { label: t('Event tag'), value: '25' },
      { label: t('Event tag value'), value: '26' }
    ],
    1: [
      { label: t('Host IP'), value: '7' },
      { label: t('Discovered service type'), value: '8' },
      { label: t('Discovered service port'), value: '9' },
      { label: t('Discovery status'), value: '10' },
      { label: t('Uptime or downtime duration'), value: '11' },
      { label: t('Received value'), value: '12' },
      { label: t('Discovery rule'), value: '18' },
      { label: t('Discovery check'), value: '19' },
      { label: t('Proxy'), value: '20' },
      { label: t('Discovery object'), value: '21' }
    ],
    2: [
      { label: t('Proxy'), value: '20' },
      { label: t('Host name'), value: '22' },
      { label: t('Host metadata'), value: '24' }
    ],
    3: [
      { label: t('Host group'), value: '0' },
      { label: t('Host'), value: '1' },
      { label: t('Host template'), value: '13' },
      { label: t('Event type'), value: '23' },
      { label: t('Event tag'), value: '25' },
      { label: t('Event tag value'), value: '26' }
    ],
    4: [
      { label: t('Event tag'), value: '25' },
      { label: t('Event tag value'), value: '26' },
      { label: t('Service'), value: '27' },
      { label: t('Service name'), value: '28' }
    ]
  };

  const CONDITION_TYPE_OPTIONS = CONDITION_TYPES[0];

  const { options: HOST_GROUP_OPTIONS } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {},
    options: { label: 'name', value: 'groupid' }
  });

  const { options: HOST_OPTIONS } = useOptions({
    method: HostMethods.hostGet,
    params: {},
    options: { label: 'name', value: 'hostid' }
  });

  const { options: TRIGGER_OPTIONS } = useOptions({
    method: TriggerMethods.triggerGet,
    params: {
      output: ['description', 'triggerid', 'status', 'priority'],
      selectHosts: ['name', 'hostid']
    },
    options: { label: 'description', value: 'triggerid' }
  });

  const SEVERITY_OPTIONS = useSeverity();

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        bordered={true}
        dataSource={data}
        rowKey="usrgrpid"
        pagination={false}
        footer={() => (
          <Flex gap={'large'}>
            <CustomButton size={'middle'} type="primary" onClick={openAddModal}>
              {t('Add')}
            </CustomButton>
          </Flex>
        )}
      />
      <Modal
        title={editingIndex !== null ? t('Edit', { ns: 'reports' }) : t('Add', { ns: 'reports' })}
        width={450}
        open={isModalVisible}
        footer={null}
        onCancel={closeAddModal}>
        <Form layout="vertical" name="form" size="large" onFinish={handleSubmit(onSubmitHandler)}>
          <>
            <Row gutter={[20, 20]} style={{ marginTop: '25px' }}>
              <Col span={24}>
                <Form.Item
                  label={t('Type', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'type')}
                  required={false}>
                  <Controller
                    name="type"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect {...field} options={CONDITION_TYPE_OPTIONS} />
                    )}
                  />
                </Form.Item>
              </Col>

              <Col span={24}>
                <Form.Item
                  label={t('Operator', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'operator')}
                  required={false}>
                  <Controller
                    name="operator"
                    control={control}
                    render={({ field }) => (
                      <CustomRadioButtons {...field} options={OPERATOR_TYPE_OPTIONS} />
                    )}
                  />
                </Form.Item>
              </Col>

              {watch('type') == '0' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Host group', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'groupid')}
                      required={true}>
                      <Controller
                        name="groupid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal
                            {...field}
                            options={HOST_GROUP_OPTIONS}
                            mode="multiple"
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('type') == '1' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Host', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'hostid')}
                      required={true}>
                      <Controller
                        name="hostid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal {...field} options={HOST_OPTIONS} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('type') == '2' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Trigger', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'triggerid')}
                      required={true}>
                      <Controller
                        name="triggerid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithFilter
                            {...field}
                            options={TRIGGER_OPTIONS}
                            label={t('Trigger', { ns: 'monitoring' }) as string}
                            columns={[
                              {
                                title: t('Name'),
                                dataIndex: ['data', 'description'],
                                render: (description) => {
                                  return <>{description}</>;
                                },
                                width: '50%'
                              },
                              {
                                title: t('Severity'),
                                dataIndex: ['data', 'priority'],
                                render: (severity) => <SeverityTag severity={severity} />
                              },
                              {
                                title: t('Status'),
                                dataIndex: ['data', 'status'],
                                render: (status) => {
                                  switch (status) {
                                    case '0':
                                      return (
                                        <Typography.Text type="success">
                                          {t('Enabled', { ns: 'monitoring' })}
                                        </Typography.Text>
                                      );
                                    case '1':
                                      return (
                                        <Typography.Text type="danger">
                                          {t('Disabled', { ns: 'monitoring' })}
                                        </Typography.Text>
                                      );
                                  }
                                }
                              }
                            ]}
                            filter={{
                              filterName: t('Hosts'),
                              filterDataName: 'hosts',
                              filterValueName: 'hostid',
                              filterOptions: HOST_OPTIONS || [],
                              multiple: false,
                              defaultFilterValue: HOST_OPTIONS?.[0].value
                            }}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('type') == '3' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Value', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'value')}
                      required={true}>
                      <Controller
                        name="value"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('type') == '4' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Severity', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'severity')}
                      required={true}>
                      <Controller
                        name="severity"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect {...field} options={SEVERITY_OPTIONS} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              <Col span={24}>
                <Form.Item style={{ marginTop: '20px' }}>
                  <Flex justify="end" gap={'middle'}>
                    <CustomButton
                      htmlType="button"
                      onClick={() => {
                        closeAddModal();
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
          </>
        </Form>
      </Modal>
    </Flex>
  );
};

export default Conditions;
