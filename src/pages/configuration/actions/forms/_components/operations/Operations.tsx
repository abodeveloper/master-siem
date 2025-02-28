import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Flex, Form, Modal, Row, Table, Typography } from 'antd';
import {
  HostGroupMethods,
  HostMethods,
  MediaTypeMethods,
  TemplateMethods,
  UserGroupMethods,
  UserMethods
} from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelectWithFilter from 'components/form-elements/custom-select-with-filter/CustomSelectWithFilter';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import useOptions from 'hooks/api/useOptions';
import { t } from 'i18next';
import { get, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { useParams } from 'react-router-dom';
import { getLabelFromValue, getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

const Operations = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
  const { eventsource } = useParams();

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
    ...(eventsource == '0'
      ? [
          {
            title: t('Steps'),
            dataIndex: 'steps',
            width: '80px',
            render: (_: string, item: Record<string, any>) => {
              const esc_step_from = get(item, 'esc_step_from');
              const esc_step_to = get(item, 'esc_step_to');

              return (
                <Flex align="center" gap={'5px'}>
                  <Typography.Text>{esc_step_from}</Typography.Text> -
                  <Typography.Text>{esc_step_to}</Typography.Text>
                </Flex>
              );
            }
          }
        ]
      : []),
    {
      title: t('Details'),
      dataIndex: 'operationtype',
      render: (operationtype: string, item: Record<string, any>) => {
        const opmessage_grp = get(item, 'opmessage_grp');
        const opmessage_usr = get(item, 'opmessage_usr');
        const mediatypeid = get(item, 'mediatypeid');
        const opgroup = get(item, 'opgroup');
        const opcommand_hst = get(item, 'opcommand_hst');
        const optemplate = get(item, 'optemplate');
        const opinventory = get(item, 'opinventory');

        switch (Number(operationtype)) {
          case 0:
            return (
              <Flex gap={'10px'} vertical>
                {!isEmpty(opmessage_grp) && (
                  <Flex align="center" gap={'10px'}>
                    <Typography.Text strong>{t('Send message to user groups')}:</Typography.Text>
                    <Typography.Text>
                      {getLabelFromValue(USER_GROUP_OPTIONS, opmessage_grp)}
                    </Typography.Text>
                  </Flex>
                )}
                {!isEmpty(opmessage_usr) && (
                  <Flex align="center" gap={'10px'}>
                    <Typography.Text strong>{t('Send message to users')}:</Typography.Text>
                    <Typography.Text>
                      {getLabelFromValue(USER_OPTIONS, opmessage_usr)}
                    </Typography.Text>
                  </Flex>
                )}
                <Typography.Text>
                  {t('Media types')}:{' '}
                  {getLabelFromValue(
                    [{ label: t('All media'), value: '0' }, ...(MEDIA_TYPE_OPTIONS || [])],
                    mediatypeid
                  )}
                </Typography.Text>
              </Flex>
            );
          case 2:
            return <Typography.Text strong>{t('Add host')}</Typography.Text>;
          case 3:
            return <Typography.Text strong>{t('Remove host')}</Typography.Text>;
          case 4:
            return (
              <Flex align="center" gap={'10px'}>
                <Typography.Text strong>{t('Add to host groups')}:</Typography.Text>
                <Typography.Text>{getLabelFromValue(HOST_GROUP_OPTIONS, opgroup)}</Typography.Text>
              </Flex>
            );
          case 5:
            return (
              <Flex align="center" gap={'10px'}>
                <Typography.Text strong>{t('Remove from host groups')}:</Typography.Text>
                <Typography.Text>{getLabelFromValue(HOST_GROUP_OPTIONS, opgroup)}</Typography.Text>
              </Flex>
            );
          case 6:
            return (
              <Flex align="center" gap={'10px'}>
                <Typography.Text strong>{t('Linked to templates')}:</Typography.Text>
                <Typography.Text>{getLabelFromValue(TEMPLATE_OPTIONS, optemplate)}</Typography.Text>
              </Flex>
            );
          case 7:
            return (
              <Flex align="center" gap={'10px'}>
                <Typography.Text strong>{t('Unlink from templates')}:</Typography.Text>
                <Typography.Text>{getLabelFromValue(TEMPLATE_OPTIONS, optemplate)}</Typography.Text>
              </Flex>
            );
          case 8:
            return <Typography.Text strong>{t('Enable host')}</Typography.Text>;
          case 9:
            return <Typography.Text strong>{t('Disable host')}</Typography.Text>;
          case 10:
            return (
              <Flex align="center" gap={'10px'}>
                <Typography.Text strong>{t('Set host inventory mode')}:</Typography.Text>
                <Typography.Text>
                  {getLabelFromValue(INVENTORY_MODE_OPTIONS, opinventory)}
                </Typography.Text>
              </Flex>
            );
          default:
            return <></>;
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
    setValue('operations', updatedData);
  }, [data]);

  /// form

  const defaultValues = editingIndex !== null ? data[editingIndex] : null;

  const validationSchema = yup
    .object()
    .shape({
      esc_step_from: yup
        .number()
        .nullable()
        .transform((value, originalValue) => (originalValue === '' ? null : value))
        .when(['operationtype'], {
          is: (operationtype: string) => operationtype === '0' && eventsource === '0',
          then: (schema) =>
            schema
              .required(t('Field is required!') as string)
              .min(1, t('Step from must be at least 1') as string)
              .test(
                'valid-range',
                t('Step from must be less than or equal to Step to') as string,
                function (value) {
                  const { esc_step_to } = this.parent;
                  if (value && esc_step_to) {
                    return value <= esc_step_to;
                  }
                  return true;
                }
              ),
          otherwise: (schema) => schema.notRequired()
        }),
      esc_step_to: yup
        .number()
        .nullable()
        .transform((value, originalValue) => (originalValue === '' ? null : value))
        .when(['operationtype'], {
          is: (operationtype: string) => operationtype === '0' && eventsource === '0',
          then: (schema) =>
            schema
              .required(t('Field is required!') as string)
              .min(1, t('Step to must be at least 1') as string)
              .test(
                'valid-range',
                t('Step to must be greater than or equal to Step from') as string,
                function (value) {
                  const { esc_step_from } = this.parent;
                  if (value && esc_step_from) {
                    return value >= esc_step_from;
                  }
                  return true;
                }
              ),
          otherwise: (schema) => schema.notRequired()
        }),
      operationtype: yup.string().required('Field is required!'),
      opgroup: yup.array().when('operationtype', {
        is: (val: string) => val === '4' || val === '5',
        then: (schema) => schema.required('Field is required!'),
        otherwise: (schema) => schema.notRequired()
      }),
      optemplate: yup.array().when('operationtype', {
        is: (val: string) => val === '6' || val === '7',
        then: (schema) => schema.required('Field is required!'),
        otherwise: (schema) => schema.notRequired()
      }),
      opinventory: yup.string().when('operationtype', {
        is: (val: string) => val === '10',
        then: (schema) => schema.required('Field is required!'),
        otherwise: (schema) => schema.notRequired()
      }),
      opmessage_grp: yup.array().when('operationtype', {
        is: (val: string) => val === '0',
        then: (schema) => schema.notRequired()
      }),
      opmessage_usr: yup.array().when('operationtype', {
        is: (val: string) => val === '0',
        then: (schema) => schema.notRequired()
      })
    })
    .test('users-or-groups-required', 'Either users or groups is required!', function (values) {
      if (
        values.operationtype === '0' &&
        !values.opmessage_usr?.length &&
        !values.opmessage_grp?.length
      ) {
        const error = new yup.ValidationError(
          'Either users or groups is required!',
          values,
          'opmessage_usr'
        );
        error.inner = [
          new yup.ValidationError(
            t('At least one user or user group must be selected.') as string,
            values,
            'opmessage_usr'
          ),
          new yup.ValidationError(
            t('At least one user or user group must be selected.') as string,
            values,
            'opmessage_grp'
          )
        ];
        throw error;
      }
      return true;
    });

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    operationtype: '0',
    esc_step_from: '1',
    esc_step_to: '1',
    esc_period: '0',
    mediatypeid: '0',
    opinventory: '0'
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
  };

  const OPERATION_TYPES: Record<number, { label: string; value: string }[]> = {
    0: [{ label: t('Send message'), value: '0' }],
    1: [
      { label: t('Send message'), value: '0' },
      { label: t('Add host'), value: '2' },
      { label: t('Remove host'), value: '3' },
      { label: t('Add to host group'), value: '4' },
      { label: t('Remove from host group'), value: '5' },
      { label: t('Link to template'), value: '6' },
      { label: t('Unlink from template'), value: '7' },
      { label: t('Enable host'), value: '8' },
      { label: t('Disable host'), value: '9' },
      { label: t('Set host inventory mode'), value: '10' }
    ],
    2: [
      { label: t('Send message'), value: '0' },
      { label: t('Add host'), value: '2' },
      { label: t('Remove host'), value: '3' },
      { label: t('Add to host group'), value: '4' },
      { label: t('Remove from host group'), value: '5' },
      { label: t('Link to template'), value: '6' },
      { label: t('Unlink from template'), value: '7' },
      { label: t('Enable host'), value: '8' },
      { label: t('Disable host'), value: '9' },
      { label: t('Set host inventory mode'), value: '10' }
    ],
    3: [{ label: t('Send message'), value: '0' }]
  };

  const OPERATION_TYPE_OPTIONS = OPERATION_TYPES[Number(eventsource)];

  const { options: USER_GROUP_OPTIONS } = useOptions({
    method: UserGroupMethods.userGroupGet,
    params: {
      output: ['name', 'usrgrpid']
    },
    options: { label: 'name', value: 'usrgrpid' }
  });

  const { options: USER_OPTIONS } = useOptions({
    method: UserMethods.userGet,
    params: {
      output: ['name', 'userid', 'username', 'surname']
    },
    options: { label: 'username', value: 'userid' }
  });

  const { options: HOST_GROUP_OPTIONS } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {
      output: ['name', 'groupid']
    },
    options: { label: 'name', value: 'groupid' },
    enabled: eventsource == '1' || eventsource == '2'
  });

  const { options: HOST_OPTIONS } = useOptions({
    method: HostMethods.hostGet,
    params: {
      output: ['name', 'hostid'],
      selectGroups: ['name', 'groupid']
    },
    options: { label: 'name', value: 'hostid' },
    enabled: eventsource == '1' || eventsource == '2'
  });

  const { options: MEDIA_TYPE_OPTIONS } = useOptions({
    method: MediaTypeMethods.mediaTypeGet,
    params: {
      output: ['name', 'mediatypeid']
    },
    options: { label: 'name', value: 'mediatypeid' }
  });

  const { options: TEMPLATE_OPTIONS } = useOptions({
    method: TemplateMethods.templateGet,
    params: {
      output: ['name', 'templateid'],
      selectGroups: ['name', 'groupid']
    },
    options: { label: 'name', value: 'templateid' },
    enabled: eventsource == '1' || eventsource == '2'
  });

  const INVENTORY_MODE_OPTIONS = [
    {
      label: t('Manual'),
      value: '0'
    },
    {
      label: t('Automatic'),
      value: '1'
    }
  ];

  useEffect(() => {
    reset(defaultValues);
  }, [JSON.stringify(defaultValues)]);

  return (
    <Flex vertical gap={'large'}>
      <Table
        columns={columns}
        bordered={true}
        dataSource={data}
        rowKey="id"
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
        width={600}
        open={isModalVisible}
        footer={null}
        onCancel={closeAddModal}>
        <Form layout="vertical" name="form" size="large" onFinish={handleSubmit(onSubmitHandler)}>
          <>
            <Row gutter={[20, 20]} style={{ marginTop: '25px' }}>
              <Col span={24}>
                <Form.Item
                  label={t('Operation', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'operationtype')}
                  required={true}>
                  <Controller
                    name="operationtype"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect {...field} options={OPERATION_TYPE_OPTIONS} />
                    )}
                  />
                </Form.Item>
              </Col>

              {watch('operationtype') === '0' && (
                <>
                  {eventsource == '0' && (
                    <>
                      <Col span={24}>
                        <Form.Item
                          label={t('Steps', { ns: 'reports' })}
                          {...getValidationStatus(errors, 'esc_step_from')}
                          required={false}>
                          <Row gutter={[20, 20]}>
                            <Col span={6}>
                              <Controller
                                name="esc_step_from"
                                control={control}
                                render={({ field }) => <CustomInput {...field} />}
                              />
                            </Col>
                            <Col
                              span={1}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center'
                              }}>
                              <Typography.Text>-</Typography.Text>
                            </Col>
                            <Col span={6}>
                              <Controller
                                name="esc_step_to"
                                control={control}
                                render={({ field }) => <CustomInput {...field} />}
                              />
                            </Col>
                            <Col span={11} style={{ display: 'flex', alignItems: 'center' }}>
                              <Typography.Text>0 - ({t('infinitely')})</Typography.Text>
                            </Col>
                          </Row>
                        </Form.Item>
                      </Col>
                      <Col span={24}>
                        <Form.Item
                          label={t('Step duration', { ns: 'reports' })}
                          {...getValidationStatus(errors, 'esc_period')}
                          required={false}>
                          <Row gutter={[20, 20]}>
                            <Col span={13}>
                              <Controller
                                name="esc_period"
                                control={control}
                                render={({ field }) => <CustomInput {...field} />}
                              />
                            </Col>
                            <Col span={11} style={{ display: 'flex', alignItems: 'center' }}>
                              <Typography.Text>0 - ({t('use action default')})</Typography.Text>
                            </Col>
                          </Row>
                        </Form.Item>
                      </Col>
                    </>
                  )}

                  <Col span={24}>
                    <Form.Item
                      label={t('Send to user groups', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'opmessage_grp')}
                      required={false}>
                      <Controller
                        name="opmessage_grp"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal
                            {...field}
                            mode="multiple"
                            options={USER_GROUP_OPTIONS}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>

                  <Col span={24}>
                    <Form.Item
                      label={t('Send to users', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'opmessage_usr')}
                      required={false}>
                      <Controller
                        name="opmessage_usr"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithCheckModal
                            {...field}
                            mode="multiple"
                            options={USER_OPTIONS}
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

                  <Col span={24}>
                    <Form.Item
                      label={t('Send only to', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'mediatypeid')}
                      required={false}>
                      <Controller
                        name="mediatypeid"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              { label: t('All media'), value: '0' },
                              ...(MEDIA_TYPE_OPTIONS || [])
                            ]}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>

                  <Col span={24}>
                    <Form.Item
                      label={t('Custom message', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'default_msg')}
                      required={false}>
                      <Controller
                        name="default_msg"
                        control={control}
                        render={({ field }) => <CustomSwitch {...field} />}
                      />
                    </Form.Item>
                  </Col>

                  {watch('default_msg') === true && (
                    <>
                      <Col span={24}>
                        <Form.Item
                          label={t('Subject', { ns: 'reports' })}
                          {...getValidationStatus(errors, 'subject')}
                          required={false}>
                          <Controller
                            name="subject"
                            control={control}
                            render={({ field }) => <CustomInput {...field} />}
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
                            render={({ field }) => <CustomTextarea {...field} />}
                          />
                        </Form.Item>
                      </Col>
                    </>
                  )}
                </>
              )}

              {(watch('operationtype') == '4' || watch('operationtype') == '5') && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Host groups', { ns: 'reports' })}
                      {...getValidationStatus(errors, 'opgroup')}
                      required={true}>
                      <Controller
                        name="opgroup"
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

              {(watch('operationtype') == '6' || watch('operationtype') == '7') && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Templates', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'optemplate')}
                      required={true}>
                      <Controller
                        name="optemplate"
                        control={control}
                        render={({ field }) => (
                          <CustomSelectWithFilter
                            {...field}
                            options={TEMPLATE_OPTIONS}
                            label={t('Templates', { ns: 'monitoring' }) as string}
                            mode="multiple"
                            filter={{
                              filterName: t('Host groups'),
                              filterDataName: 'groups',
                              filterValueName: 'groupid',
                              filterOptions: HOST_OPTIONS || [],
                              multiple: false
                            }}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </>
              )}

              {watch('operationtype') == '10' && (
                <>
                  <Col span={24}>
                    <Form.Item
                      label={t('Inventory mode', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'opinventory')}
                      required={true}>
                      <Controller
                        name="opinventory"
                        control={control}
                        render={({ field }) => (
                          <CustomRadioButtons {...field} options={INVENTORY_MODE_OPTIONS} />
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

export default Operations;
