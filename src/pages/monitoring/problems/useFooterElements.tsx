import { yupResolver } from '@hookform/resolvers/yup';
import { Col, Flex, Form, Modal, Popover, Row, Table, Tag } from 'antd';
import ApiService from 'api/ApiService';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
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

export function prepareProblemUpdateDto(item: any) {
  const message = get(item, 'message', '');
  const severity = get(item, 'severity', null);

  let action = 0;

  if (item.close_problem) action += 1; // 1 - close problem
  if (item.aknowledge_event) action += 2; // 2 - acknowledge event
  if (message) action += 4; // 4 - add message (agar message bo‘lsa)
  if (item.change_severity) action += 8; // 8 - change severity
  if (item.unaknowledge_event) action += 16; // 16 - unacknowledge event

  return {
    ...(message && { message }),
    ...(severity && { severity }),
    ...(action > 0 && { action })
  };
}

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
    setModalOpen(false);
    toast.setMessage(t('Done successfully')).setDesc('').success();
    reset();
  };

  const { data: problemsData } = useQuery({
    queryKey: ['problemData', selectedRowKeys, modalOpen], // keyga ham qo‘shib qo‘ysak yaxshi
    queryFn: () =>
      ApiService.AnyRequest('event.get', {
        output: 'extend',
        eventids: selectedRowKeys.map((item) => item)
      }),
    select: (response) => response,
    enabled: modalOpen, // faqat 1 ta bo‘lsa so‘rov ishlaydi
    keepPreviousData: false,
    onSuccess: (data) => {
      console.log('Success:', data);
    }
  });

  const isClosable =
    problemsData && problemsData?.every((event: any) => Number(event.source) === 3);

  // selectedRowKeys tashqarida bo‘lishi kerak (props yoki state orqali keladi)
  const updateElementState = useQuery({
    queryKey: ['acknowledge_history', selectedRowKeys, modalOpen], // keyga ham qo‘shib qo‘ysak yaxshi
    queryFn: () =>
      ApiService.AnyRequest('event.acknowledge_history', {
        output: 'extend',
        eventid: selectedRowKeys[0] // faqat bitta bo‘lsa shuni jo‘natamiz
      }),
    select: (response) => response,
    enabled: selectedRowKeys.length === 1 && modalOpen, // faqat 1 ta bo‘lsa so‘rov ishlaydi
    keepPreviousData: false,
    onSuccess: (data) => {
      console.log('Success:', data);
    }
  });

  const mutationUpdate = useMutation({
    mutationFn: (values: any) =>
      ApiService.AnyRequest('event.acknowledge', {
        eventids: selectedRowKeys.map((item) => item),
        ...values
      }),
    onSuccess: async () => {
      handleSuccess();
    },
    onError: (error: unknown) => {
      console.error(error);
    }
  });

  const handleSubmit = async (values: any) => {
    await mutationUpdate.mutateAsync(values);
  };

  const validationSchema = yup
    .object()
    .shape({
      message: yup.string().nullable(),
      change_severity: yup.boolean(),
      acknowledge_event: yup.boolean(),
      close_problem: yup.boolean(),
      unacknowledge_event: yup.boolean()
    })
    .test(
      'at-least-one',
      'At least one update operation or message must exist.',
      function (values) {
        const isValid =
          (values?.message && values.message.trim() !== '') ||
          values?.change_severity === true ||
          values?.acknowledge_event === true ||
          values?.close_problem === true ||
          values?.unacknowledge_event === true;

        if (isValid) return true;

        // ❗️ Custom path beramiz
        return this.createError({
          path: 'formError', // endi errors.formError ichida chiqadi
          message: 'At least one update operation or message must exist.'
        });
      }
    );

  const resolver = yupResolver(validationSchema);

  const methods = useForm<any>({
    defaultValues: {
      severity: '0',
      change_severity: false,
      acknowledge_event: false,
      close_problem: false
    },
    resolver
  });

  const {
    reset,
    watch,
    control,
    formState: { errors },
    handleSubmit: handleFormSubmit
  } = methods;

  const onSubmit: SubmitHandler<any> = (values) => {
    handleSubmit(prepareProblemUpdateDto(values));
  };

  const FOOTER_ELEMENTS = (
    <Flex align="center" gap="middle">
      <CustomButton disabled={isEmpty(selectedRowKeys)} onClick={() => setModalOpen(true)}>
        {t('Mass update')}
      </CustomButton>
      <Modal
        title={t('Update problem')}
        centered
        width={900}
        open={modalOpen}
        onOk={handleFormSubmit(onSubmit)}
        okText={t('Update')}
        cancelText={t('Cancel')}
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
                          ? get(problemsData, '[0].name', '')
                          : selectedRowKeys.length + ' problems selected'}
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label={t('Message')}
                        {...getValidationStatus(errors, 'message')}
                        required={false}>
                        <Controller
                          name="message"
                          control={control}
                          render={({ field }) => <CustomTextarea {...field} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <>
                        <Form.Item label={t('History')} required={false}>
                          <Table
                            pagination={false}
                            bordered={false}
                            loading={updateElementState.isLoading}
                            rowKey={(record) => record.time}
                            //@ts-ignore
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
                                render: (user_action: string | string[], item) => {
                                  const actions = Array.isArray(user_action)
                                    ? user_action
                                    : user_action && typeof user_action === 'string'
                                      ? user_action.split(',').map((action) => action.trim()) // Bo‘sh joylarni olib tashlash
                                      : [];
                                  const raw_data = get(item, 'raw_data', {});
                                  const old_severity = get(raw_data, 'old_severity', null);
                                  const new_severity = get(raw_data, 'new_severity', null);

                                  const getSeverityLabel = (severity: string) => {
                                    switch (severity) {
                                      case '0':
                                        return t('Not classified');
                                      case '1':
                                        return t('Information');
                                      case '2':
                                        return t('Warning');
                                      case '3':
                                        return t('Average');
                                      case '4':
                                        return t('High');
                                      case '5':
                                        return t('Disaster');
                                      default:
                                        return t('Unknown');
                                    }
                                  };

                                  return (
                                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                                      {actions.map((action, index) => {
                                        if (action === 'message') {
                                          return (
                                            <Tag key={index} color="blue">
                                              {t('Message')}
                                            </Tag>
                                          );
                                        }

                                        if (action == 'severity_increased') {
                                          return (
                                            <Popover
                                              key={index}
                                              content={`${getSeverityLabel(old_severity)} => ${getSeverityLabel(
                                                new_severity
                                              )}`}>
                                              <Tag color="error">{t('Severity increased')}</Tag>
                                            </Popover>
                                          );
                                        }

                                        if (action == 'severity_decreased') {
                                          return (
                                            <Popover
                                              key={index}
                                              content={`${getSeverityLabel(old_severity)} => ${getSeverityLabel(
                                                new_severity
                                              )}`}>
                                              <Tag color="success">{t('Severity decreased')}</Tag>
                                            </Popover>
                                          );
                                        }

                                        return null; // MUHIM: boshqa holatlarda ham return qilish kerak
                                      })}
                                    </div>
                                  );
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
                        label={t('Change severity')}
                        {...getValidationStatus(errors, 'change_severity')}
                        required={false}>
                        <Controller
                          name="change_severity"
                          control={control}
                          render={({ field }) => <CustomSwitch {...field} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label={t('Severity')}
                        {...getValidationStatus(errors, 'severity')}
                        required={false}>
                        <Controller
                          name="severity"
                          control={control}
                          render={({ field }) => (
                            <CustomRadioButtons
                              {...field}
                              disabled={watch('change_severity') !== true}
                              options={[
                                {
                                  label: t('Not classified'),
                                  value: '0'
                                },
                                {
                                  label: t('Information'),
                                  value: '1'
                                },
                                {
                                  label: t('Warning'),
                                  value: '2'
                                },
                                {
                                  label: t('Average'),
                                  value: '3'
                                },
                                {
                                  label: t('High'),
                                  value: '4'
                                },
                                {
                                  label: t('Disaster'),
                                  value: '5'
                                }
                              ]}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label={t('Acknowledge')}
                        {...getValidationStatus(errors, 'acknowledge_event')}
                        required={false}>
                        <Controller
                          name="acknowledge_event"
                          control={control}
                          render={({ field }) => <CustomSwitch {...field} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        label={t('Close problem')}
                        {...getValidationStatus(errors, 'close_problem')}
                        required={false}>
                        <Controller
                          name="close_problem"
                          control={control}
                          disabled={!isClosable}
                          render={({ field }) => <CustomSwitch {...field} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item
                        {...getValidationStatus(errors, 'formError')}
                        required={true}></Form.Item>
                    </Col>
                  </Row>
                </Flex>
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
