import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import useOptions from 'hooks/api/useOptions';
import React from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { getValidationStatus } from 'utils/helper';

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

  const {
    fields: parameterFields,
    append: appendParameter,
    remove: removeParameter
  } = useFieldArray({
    control,
    name: 'parameters'
  });

  const {
    fields: queryFields,
    append: appendQuery,
    remove: removeQuery
  } = useFieldArray({
    control,
    name: 'query_fields'
  });

  const {
    fields: headerFields,
    append: appendHeader,
    remove: removeHeader
  } = useFieldArray({
    control,
    name: 'headers'
  });

  const { data: keysData } = useOptions({
    method: 'item.get_data',
    params: { type: 0 }
  });

  const keysOptions = Object.entries(keysData).map(([key, value]) => ({
    label: `${key} - ${value.description}`,
    value: key
  }));

  const { options: itemOptions } = useOptions({
    method: 'item.get',
    params: { templateids: templateid },
    options: { label: 'name', value: 'itemid' }
  });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Name', { ns: 'monitoring' })}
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
                label={t('Event name', { ns: 'monitoring' })}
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
                label={t('Operational data', { ns: 'monitoring' })}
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
                label={t('Severity', { ns: 'monitoring' })}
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

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={
                      watch('recovery_mode') == '1'
                        ? t('Problem expression', { ns: 'monitoring' })
                        : t('Expression', { ns: 'monitoring' })
                    }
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
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('OK event generation', { ns: 'monitoring' })}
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
                        label={t('Recovery expression', { ns: 'monitoring' })}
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
                label={t('PROBLEM event generation mode', { ns: 'monitoring' })}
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
                    label={t('POK event closes', { ns: 'monitoring' })}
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
                        label={t('Tag for matching', { ns: 'monitoring' })}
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
              <Form.Item
                label={t('URL', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'url')}
                required={false}>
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
                    label={t('Description', { ns: 'monitoring' })}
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
