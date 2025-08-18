import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Modal, Row, Table, Tag } from 'antd';
import ApiService from 'api/ApiService';
import { HostMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import { get, isEmpty } from 'lodash';
import React, { useState } from 'react';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
    QueryObserverResult,
    RefetchOptions,
    RefetchQueryFilters,
    useMutation,
    useQuery
} from 'react-query';
import toast from 'services/notification/toast';
import { getValidationStatus } from 'utils/helper';
import * as yup from 'yup';

export const useFooterElements = (
  selectedRowKeys: React.Key[],
  setSelectedRowKeys: (keys: React.Key[]) => void,
  refetch: <TPageData>(
    options?: RefetchOptions & RefetchQueryFilters<TPageData>
  ) => Promise<QueryObserverResult<{ data: {}; pagination: {} }, unknown>>
) => {
  const { t } = useTranslation();

  const [modalOpen, setModalOpen] = useState(false);

  const handleSuccess = () => {
    refetch();
    setSelectedRowKeys([]);
    toast.setMessage(t('Done successfully')).setDesc('').success();
  };

  const enabledMutate = useMutation({
    mutationFn: () =>
      ApiService.AnyRequest(
        HostMethods.hostUpdate,
        selectedRowKeys.map((item) => ({ hostid: item, status: 0 }))
      ),
    mutationKey: ['enabled-hosts'],
    onSuccess: () => {
      handleSuccess();
    },
    onError: (error: any) => {
      console.log(error);
    }
  });

  // selectedRowKeys tashqarida bo‘lishi kerak (props yoki state orqali keladi)
  const updateElementState = useQuery({
    queryKey: ['acknowledge_history', selectedRowKeys?.[0]], // keyga ham qo‘shib qo‘ysak yaxshi
    queryFn: () =>
      ApiService.AnyRequest('event.acknowledge_history', {
        output: 'extend',
        eventid: selectedRowKeys[0] // faqat bitta bo‘lsa shuni jo‘natamiz
      }),
    select: (response) => response,
    enabled: selectedRowKeys.length === 1, // faqat 1 ta bo‘lsa so‘rov ishlaydi
    onSuccess: (data) => {
      console.log('Success:', data);
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: any) =>
      ApiService.AnyRequest('event.acknowledge', {
        ...values
      }),
    onSuccess: async () => {},
    onError: (error: unknown) => {
      console.error(error);
    }
  });

  const handleSubmit = async (values: any) => {
    await mutationUpdate.mutateAsync(values);
  };

  const validationSchema = yup.object().shape({
    work_period: yup.string().required('Field is required !'),
    history_period: yup.string().required('Field is required !'),
    period_default: yup.string().required('Field is required !'),
    max_period: yup.string().required('Field is required !')
  });

  const resolver = yupResolver(validationSchema);

  const methods = useForm<any>({
    defaultValues: {},
    resolver
  });

  const {
    reset,
    control,
    formState: { errors },
    handleSubmit: handleFormSubmit
  } = methods;

  const onSubmit: SubmitHandler<any> = (values) => {
    // handleSubmit(prepareSettingsDto(values));
  };

  //   useEffect(() => {
  //     reset(defaultValues);
  //   }, [JSON.stringify(defaultValues)]);

  const FOOTER_ELEMENTS = (
    <Flex align="center" gap="middle">
      <CustomButton disabled={isEmpty(selectedRowKeys)} onClick={() => setModalOpen(true)}>
        {t('Mass update')}
      </CustomButton>
      <Modal
        title={t('Update problem')}
        centered
        width={800}
        open={modalOpen}
        onOk={() => setModalOpen(false)}
        onCancel={() => setModalOpen(false)}>
        <Flex align="center" style={{ padding: '8px 0px 0px 0px' }}>
          <Form
            layout="vertical"
            className="update-form"
            name="update-form"
            size="large"
            onFinish={handleFormSubmit(onSubmit)}>
            <FormProvider {...methods}>
              <Flex vertical gap={'32px'}>
                <Flex vertical gap={'20px'}>
                  <Row gutter={[20, 20]}>
                    <Col span={24}>
                      <Form.Item label={t('Problem')} required={false}>
                        {selectedRowKeys.length === 1
                          ? get(updateElementState, 'data[0].event_name')
                          : selectedRowKeys.length + ' problems selected'}
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <>
                        <Form.Item label={t('History')} required={false}>
                          <Table
                            pagination={false}
                            bordered={false}
                            dataSource={updateElementState?.data}
                            columns={[
                              {
                                title: t('Time'),
                                dataIndex: 'time',
                                key: 'time'
                              },
                              {
                                title: t('User'),
                                dataIndex: 'user',
                                key: 'age'
                              },
                              {
                                title: t('User action'),
                                dataIndex: 'user_action',
                                key: 'user_action',
                                render: (user_action: string) => {
                                  let label;

                                  switch (user_action) {
                                    case 'message':
                                      label = t('Message');
                                      break;
                                    case 'unacknowledge':
                                      label = t('Unacknowledged');
                                      break;
                                    default:
                                      label = t('Unknown action');
                                  }

                                  return <Tag>{label}</Tag>;
                                }
                              },
                              {
                                title: t('Message'),
                                dataIndex: 'message',
                                key: 'message'
                              }
                            ]}
                          />
                        </Form.Item>
                      </>
                    </Col>

                    <Col span={24}>
                      <Form.Item
                        label={t('Default language')}
                        {...getValidationStatus(errors, 'default_lang')}
                        required={false}>
                        <Controller
                          name="default_lang"
                          control={control}
                          render={({ field }) => (
                            <CustomSelect {...field} options={[]} showSearch={false} />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label={t('Working time')}
                        {...getValidationStatus(errors, 'work_period')}
                        required={true}>
                        <Controller
                          name="work_period"
                          control={control}
                          render={({ field }) => <CustomInput {...field} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label={t('Show warning if Zabbix server is down')}
                        {...getValidationStatus(errors, 'server_check_interval')}
                        required={false}>
                        <Controller
                          name="server_check_interval"
                          control={control}
                          render={({ field }) => <CustomSwitch {...field} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Flex>
                <Form.Item>
                  <Flex align="center" justify="end" gap="16px">
                    <CustomButton type="primary" htmlType="submit" loading={false} disabled={false}>
                      {t('Update')}
                    </CustomButton>
                  </Flex>
                </Form.Item>
              </Flex>
            </FormProvider>
          </Form>
        </Flex>
      </Modal>
    </Flex>
  );

  return FOOTER_ELEMENTS;
};

export default useFooterElements;
