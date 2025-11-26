import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { getValidationStatus } from 'utils/helper';
import ExpressionForm from './ExpressionForm';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const TriggerForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();
  const { templateid } = useParams();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Name')}
                {...getValidationStatus(errors, 'description')}
                required={true}>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Event name')}
                {...getValidationStatus(errors, 'event_name')}
                required={false}>
                <Controller
                  name="event_name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Operational data')}
                {...getValidationStatus(errors, 'opdata')}
                required={false}>
                <Controller
                  name="opdata"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Severity')}
                {...getValidationStatus(errors, 'priority')}
                required={false}>
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        { label: t('Not classified'), value: '0' },
                        { label: t('Information'), value: '1' },
                        { label: t('Warning'), value: '2' },
                        { label: t('Average'), value: '3' },
                        { label: t('High'), value: '4' },
                        { label: t('Disaster'), value: '5' }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {/* <Col span={24}>
          <ExpressionForm />
        </Col> */}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Expression')}
                {...getValidationStatus(errors, 'expression')}
                required={true}>
                <Controller
                  name="expression"
                  control={control}
                  render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('OK event generation')}
                {...getValidationStatus(errors, 'recovery_mode')}
                required={false}>
                <Controller
                  name="recovery_mode"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        {
                          label: t('Expression'),
                          value: '0'
                        },
                        {
                          label: t('Recovery expression'),
                          value: '1'
                        },
                        {
                          label: t('None'),
                          value: '2'
                        }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {watch('recovery_mode') == '1' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Recovery expression')}
                        {...getValidationStatus(errors, 'recovery_expression')}
                        required={true}>
                        <Controller
                          name="recovery_expression"
                          control={control}
                          render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Col>
          </>
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('PROBLEM event generation mode')}
                {...getValidationStatus(errors, 'type')}
                required={false}>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        {
                          label: t('Single'),
                          value: '0'
                        },
                        {
                          label: t('Multiple'),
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

        {(watch('recovery_mode') == '0' || watch('recovery_mode') == '1') && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('POK event closes')}
                    {...getValidationStatus(errors, 'correlation_mode')}
                    required={false}>
                    <Controller
                      name="correlation_mode"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('All problems'),
                              value: '0'
                            },
                            {
                              label: t('All problems if tag values match'),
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

            {watch('correlation_mode') === '1' && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Tag for matching')}
                        {...getValidationStatus(errors, 'correlation_tag')}
                        required={true}>
                        <Controller
                          name="correlation_tag"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>
              </>
            )}
          </>
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Allow manual close')}
                {...getValidationStatus(errors, 'manual_close')}
                required={false}>
                <Controller
                  name="manual_close"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item label={t('URL')} {...getValidationStatus(errors, 'url')} required={false}>
                <Controller
                  name="url"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Description')}
                    {...getValidationStatus(errors, 'comments')}
                    required={false}>
                    <Controller
                      name="comments"
                      control={control}
                      render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Enabled')}
                {...getValidationStatus(errors, 'status')}
                required={false}>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default TriggerForm;
