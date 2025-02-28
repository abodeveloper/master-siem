import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Col, Flex, Form, Modal, Row, Table, Typography } from 'antd';
import { MediaTypeMethods, UserGroupMethods, UserMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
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

const RecoveryOperations = ({ setValue, defaultData }: { setValue: any; defaultData: any[] }) => {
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
    {
      title: t('Details'),
      dataIndex: 'operationtype',
      render: (operationtype: string, item: Record<string, any>) => {
        const opmessage_grp = get(item, 'opmessage_grp');
        const opmessage_usr = get(item, 'opmessage_usr');
        const mediatypeid = get(item, 'mediatypeid');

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
                  {mediatypeid == '0'
                    ? t('All media')
                    : getLabelFromValue(MEDIA_TYPE_OPTIONS, mediatypeid)}
                </Typography.Text>
              </Flex>
            );
          case 11:
            return <Typography.Text strong>{t('Notify all involved')}</Typography.Text>;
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
    setValue('recovery_operations', updatedData);
  }, [data]);

  /// form

  const defaultValues = editingIndex !== null ? data[editingIndex] : null;

  const validationSchema = yup
    .object()
    .shape({
      operationtype: yup.string().required('Field is required!'),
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
    mediatypeid: '0'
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
    0: [
      { label: t('Send message'), value: '0' },
      { label: t('Notify all involved'), value: '11' }
    ],
    1: [],
    2: [],
    3: [
      { label: t('Send message'), value: '0' },
      { label: t('Notify all involved'), value: '11' }
    ]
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

  const { options: MEDIA_TYPE_OPTIONS } = useOptions({
    method: MediaTypeMethods.mediaTypeGet,
    params: {
      output: ['name', 'mediatypeid']
    },
    options: { label: 'name', value: 'mediatypeid' }
  });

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

              {watch('operationtype') === '11' && (
                <>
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

export default RecoveryOperations;
