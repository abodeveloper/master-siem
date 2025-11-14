import { yupResolver } from '@hookform/resolvers/yup';
import { Alert, Button, Col, Flex, Form, Modal, Row, Spin, Typography } from 'antd';
import ApiService from 'api/ApiService';
import { MediaTypeMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import { get, isArray, isEmpty } from 'lodash';
import { useEffect, useState } from 'react';
import { Controller, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useMutation, useQuery } from 'react-query';
import styled from 'styled-components';
import { getValidationStatus, handleSuccessNotification, scrollToTop } from 'utils/helper';
import * as yup from 'yup';

const { Text, Paragraph } = Typography;

const StyledModal = styled(Modal)`
  .ant-modal-header .ant-modal-title .anticon {
    color: ${(props) => props.theme.colors.colorPrimary};
    font-size: 20px;
  }
  .ant-modal-body {
    padding: 20px 0;
  }
  .ant-modal-footer {
    padding-top: 16px;
  }
`;

const LogModal = styled(Modal)`
  .ant-modal-body {
    max-height: 60vh;
    overflow-y: auto;
    padding: 16px;
    background: #fafafa;
    border: 1px solid #e8e8e8;
    border-radius: 6px;
    font-family: 'Courier New', 'Consolas', monospace;
    font-size: 13px;
    line-height: 1.6;
    color: #333;
  }

  .log-line {
    margin-bottom: 4px;
    white-space: pre-wrap;
    word-break: break-all;
  }

  .log-time {
    color: #999;
    margin-right: 8px;
    font-weight: 500;
  }

  .log-level {
    color: #1890ff;
    font-weight: bold;
    margin-right: 8px;
  }

  .log-level-error {
    color: #f5222d;
  }

  .log-message {
    color: #333;
  }
`;

interface MediaTypeTestProps {
  mediatypeid: string;
  disabled: boolean;
}

interface Parameter {
  name: string;
  value: string;
}

type FormValues =
  | { type: 'webhook' | 'script'; parameters: Parameter[] }
  | { type: 'email' | 'sms'; sendto: string; message: string; subject?: string };

interface ApiResponse {
  success: boolean;
  messages?: {
    status: string;
    type: string;
    title: string;
    items?: Array<{
      type: string;
      text: string;
      is_technical_error?: boolean;
    }>;
  };
  response?: any;
  debug?: {
    log?: Array<{
      ms: string;
      level: string;
      message: string;
    }>;
    ms?: number;
  };
}

export default function MediaTypeTest({ mediatypeid, disabled }: MediaTypeTestProps) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [logOpen, setLogOpen] = useState(false);
  const [lastResponse, setLastResponse] = useState<ApiResponse | null>(null);

  /* --------------------  Media-type so'rovi -------------------- */
  const mediaTypeQuery = useQuery({
    queryKey: ['media-type', mediatypeid],
    queryFn: () =>
      ApiService.AnyRequest(MediaTypeMethods.mediaTypeGet, {
        mediatypeids: mediatypeid
      }),
    select: (res) => (isArray(res) && !isEmpty(res) ? res[0] : null),
    enabled: open,
    staleTime: 1000,
    cacheTime: 10000
  });

  const { data: mediaType, isLoading: loadingMediaType } = mediaTypeQuery;
  const mediaTypeType = mediaType?.type;

  const getValidationSchema = (type: string | number | undefined) => {
    const isWebhookOrScript = ['1', '4', 1, 4].includes(type!);
    const isEmailOrSms = ['0', '2', 0, 2].includes(type!);

    if (isWebhookOrScript) {
      return yup.object({
        parameters: yup.array().of(
          yup.object({
            name: yup.string().optional(),
            value: yup.string().optional()
          })
        )
      });
    }

    if (isEmailOrSms) {
      return yup.object({
        sendto: yup.string().required(t('Send to is required')),
        message: yup.string().required(t('Message is required')),
        subject: yup.string().optional()
      });
    }

    return yup.object({});
  };

  /* --------------------  Form -------------------- */
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormValues>({
    defaultValues: { parameters: [] },
    resolver: yupResolver(getValidationSchema(mediaTypeType))
  });

  const { fields } = useFieldArray({
    control,
    name: 'parameters' as never
  });

  useEffect(() => {
    if (!open || !mediaType) return;

    const type = mediaType.type;
    const isWebhookOrScript = ['1', '4', 1, 4].includes(type);
    const isEmailOrSms = ['0', '2', 0, 2].includes(type);

    if (isWebhookOrScript && mediaType.parameters) {
      reset({
        type: ['1', 1].includes(type) ? 'webhook' : 'script',
        parameters: mediaType.parameters.map((p: any) => ({
          name: p.name ?? '',
          value: p.value ?? ''
        }))
      } as FormValues);
    }

    if (isEmailOrSms) {
      reset({
        type: ['0', 0].includes(type) ? 'email' : 'sms',
        sendto: '',
        message: '',
        subject: ['0', 0].includes(type) ? '' : undefined
      } as FormValues);
    }
  }, [open, mediaType, reset, mediaTypeType]);

  /* --------------------  Mutatsiya -------------------- */
  const mutation = useMutation({
    mutationFn: (values: FormValues) => {
      const payload: any = { mediatypeid };

      if ('parameters' in values) {
        payload.parameters = values.parameters;
      } else {
        payload.sendto = values.sendto;
        payload.message = values.message;
        if (values.subject) payload.subject = values.subject;
      }

      return ApiService.AnyRequest('mediatypetest.send', payload);
    },
    onSuccess: (response: ApiResponse) => {
      setLastResponse(response);
      scrollToTop();
      if (response.success) {
        handleSuccessNotification(t('Successfully submited !') as string);
        setOpen(false);
        reset();
      }
    },
    onError: (err: any) => {
      const errorResponse = err?.response?.data || err;
      setLastResponse(errorResponse);
      scrollToTop();
      console.error(err);
    }
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    mutation.mutate(data);
  };

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    reset();
    setLastResponse(null);
  };

  const openLogs = () => setLogOpen(true);
  const closeLogs = () => setLogOpen(false);

  const errorItems = lastResponse?.messages?.items?.filter((i: any) => i.type === 'error');

  const isWebhookOrScript = mediaType && ['1', '4', 1, 4].includes(mediaType.type);
  const isEmailOrSms = mediaType && ['0', '2', 0, 2].includes(mediaType.type);

  return (
    <>
      <Button onClick={handleOpen} disabled={disabled}>
        {t('Test')}
      </Button>

      {/* Asosiy Modal */}
      <StyledModal
        title={`${t('Test media type')}: ${get(mediaType, 'name', '')}`}
        open={open}
        onCancel={handleClose}
        width={700}
        footer={null}
        destroyOnClose>
        {loadingMediaType ? (
          <Flex justify="center" align="center" style={{ minHeight: 200 }}>
            <Spin size="large" />
          </Flex>
        ) : (
          <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
            <Flex vertical gap={32}>
              {/* Xatolik xabarlari */}
              {errorItems && errorItems.length > 0 && (
                <Alert
                  type="error"
                  message={t('Test failed')}
                  description={
                    <div>
                      {errorItems.map((item: any, i: number) => (
                        <Paragraph key={i} style={{ margin: 0 }}>
                          {item.text}
                        </Paragraph>
                      ))}
                    </div>
                  }
                  showIcon
                />
              )}

              {/* Webhook / Script */}
              {isWebhookOrScript && (
                <Row gutter={[16, 16]}>
                  {fields.map((field, idx) => (
                    <Col span={24} key={field.id}>
                      <Form.Item
                        label={field.name}
                        {...getValidationStatus(errors, `parameters.${idx}.value`)}>
                        <Controller
                          name={`parameters.${idx}.value` as const}
                          control={control}
                          render={({ field }) => <CustomInput {...field} />}
                        />
                      </Form.Item>
                    </Col>
                  ))}
                </Row>
              )}

              {/* Email / SMS */}
              {isEmailOrSms && (
                <Row gutter={[16, 16]}>
                  <Col span={24}>
                    <Form.Item
                      label={t('Send to')}
                      {...getValidationStatus(errors, 'sendto')}
                      required>
                      <Controller
                        name="sendto"
                        control={control}
                        render={({ field }) => <CustomInput {...field} />}
                      />
                    </Form.Item>
                  </Col>

                  <Col span={24}>
                    <Form.Item
                      label={t('Subject')}
                      {...getValidationStatus(errors, 'subject')}
                      required={false}>
                      <Controller
                        name="subject"
                        control={control}
                        render={({ field }) => (
                          <CustomInput {...field} placeholder={t('Test subject')} />
                        )}
                      />
                    </Form.Item>
                  </Col>

                  <Col span={24}>
                    <Form.Item
                      label={t('Message')}
                      {...getValidationStatus(errors, 'message')}
                      required>
                      <Controller
                        name="message"
                        control={control}
                        render={({ field }) => (
                          <CustomTextarea
                            {...field}
                            placeholder={t('This is the test message from SIEM')}
                            rows={5}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              )}

              {/* Tugmalar */}
              <Flex justify="space-between" gap={16}>
                <div>
                  {lastResponse?.debug?.log && lastResponse.debug.log.length > 0 && (
                    <CustomButton onClick={openLogs} type="default">
                      {t('Open Logs')}
                    </CustomButton>
                  )}
                </div>

                <Flex gap={8}>
                  <CustomButton onClick={handleClose}>{t('Cancel')}</CustomButton>
                  <CustomButton
                    type="primary"
                    htmlType="submit"
                    loading={mutation.isLoading}
                    disabled={loadingMediaType}>
                    {t('Send')}
                  </CustomButton>
                </Flex>
              </Flex>
            </Flex>
          </Form>
        )}
      </StyledModal>

      {/* Log Modal — oddiy, code shrifti, oq fon */}
      <LogModal
        title={t('Debug Logs')}
        open={logOpen}
        onCancel={closeLogs}
        footer={null}
        width={900}
        style={{ top: 20 }}
        maskClosable={false}>
        {lastResponse?.debug?.log && lastResponse.debug.log.length > 0 ? (
          <div>
            {lastResponse.debug.log.map((log, idx) => (
              <div key={idx} className="log-line">
                <span className="log-time">{log.ms}</span>
                <span
                  className={`log-level ${
                    log.level.toLowerCase().includes('error') ? 'log-level-error' : ''
                  }`}>
                  {log.level}
                </span>
                <span className="log-message">{log.message}</span>
              </div>
            ))}
            {lastResponse.debug.ms !== undefined && (
              <div style={{ marginTop: 16, fontSize: 12, color: '#666' }}>
                <strong>{t('Total time')}:</strong> {lastResponse.debug.ms}ms
              </div>
            )}
          </div>
        ) : (
          <Text type="secondary">{t('No logs available')}</Text>
        )}
      </LogModal>
    </>
  );
}
