import { Col, Flex, Form, Row, Space, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckbox from 'components/form-elements/custom-checkbox/CustomCheckbox';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import React from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const PreprocessingForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const {
    fields: preprocessingFields,
    append: appendpreprocessing,
    remove: removepreprocessing
  } = useFieldArray({
    control,
    name: 'preprocessing'
  });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Flex vertical gap={'large'}>
            <Row gutter={[20, 20]}>
              <Col span={1}>#</Col>
              <Col span={6}>{t('Type')}</Col>
              <Col span={9}>{t('Parameters')}</Col>
              <Col span={4}>{t('Custom on fail')}</Col>
              <Col span={4}>{t('Action')}</Col>
            </Row>
            <Row gutter={[20, 20]}>
              {preprocessingFields.map((item, index) => {
                return (
                  <React.Fragment key={`${JSON.stringify(item)}`}>
                    <Col span={1}>
                      <Flex align="center" style={{ height: '100%' }}>
                        {index + 1}
                      </Flex>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        {...getValidationStatusForArray(errors, 'preprocessing', index, 'type')}
                        required={true}>
                        <Controller
                          name={`preprocessing.${index}.type`}
                          control={control}
                          render={({ field }) => (
                            <CustomSelect
                              {...field}
                              options={[
                                {
                                  label: t('Text'),
                                  options: [
                                    {
                                      label: t('Regular expression'),
                                      value: '5' // Regular expression matching
                                    },
                                    {
                                      label: t('Replace'),
                                      value: '25' // Replace
                                    },
                                    {
                                      label: t('Trim'),
                                      value: '4' // Trim
                                    },
                                    {
                                      label: t('Right trim'),
                                      value: '2' // Right trim
                                    },
                                    {
                                      label: t('Left trim'),
                                      value: '3' // Left trim
                                    }
                                  ]
                                },
                                {
                                  label: t('Structured data'),
                                  options: [
                                    {
                                      label: t('XML XPath'),
                                      value: '11' // XML XPath
                                    },
                                    {
                                      label: t('JSONPath'),
                                      value: '12' // JSONPath
                                    },
                                    {
                                      label: t('CSV to JSON'),
                                      value: '24' // CSV to JSON
                                    },
                                    {
                                      label: t('XML to JSON'),
                                      value: '27' // XML to JSON
                                    }
                                  ]
                                },
                                {
                                  label: t('Arithmetic'),
                                  options: [
                                    {
                                      label: t('Custom multiplier'),
                                      value: '1' // Custom multiplier
                                    }
                                  ]
                                },
                                {
                                  label: t('Change'),
                                  options: [
                                    {
                                      label: t('Simple change'),
                                      value: '9' // Simple change
                                    },
                                    {
                                      label: t('Change per second'),
                                      value: '10' // Change per second
                                    }
                                  ]
                                },
                                {
                                  label: t('Numeral systems'),
                                  options: [
                                    {
                                      label: t('Boolean to decimal'),
                                      value: '6' // Boolean to decimal
                                    },
                                    {
                                      label: t('Octal to decimal'),
                                      value: '7' // Octal to decimal
                                    },
                                    {
                                      label: t('Hexadecimal to decimal'),
                                      value: '8' // Hexadecimal to decimal
                                    }
                                  ]
                                },
                                {
                                  label: t('Custom scripts'),
                                  options: [
                                    {
                                      label: t('Javascript'),
                                      value: '21' // JavaScript
                                    }
                                  ]
                                },
                                {
                                  label: t('Validation'),
                                  options: [
                                    {
                                      label: t('In range'),
                                      value: '13' // In range
                                    },
                                    {
                                      label: t('Matches regular expression'),
                                      value: '14' // Matches regular expression
                                    },
                                    {
                                      label: t('Does not match regular expression'),
                                      value: '15' // Does not match regular expression
                                    },
                                    {
                                      label: t('Check for error in JSON'),
                                      value: '16' // Check for error in JSON
                                    },
                                    {
                                      label: t('Check for error in XML'),
                                      value: '17' // Check for error in XML
                                    },
                                    {
                                      label: t('Check for error using regular expression'),
                                      value: '18' // Check for error using regular expression
                                    },
                                    {
                                      label: t('Check for not supported value'),
                                      value: '26' // Check unsupported
                                    }
                                  ]
                                },
                                {
                                  label: t('Throttling'),
                                  options: [
                                    {
                                      label: t('Discard unchanged'),
                                      value: '19' // Discard unchanged
                                    },
                                    {
                                      label: t('Discard unchanged with heartbeat'),
                                      value: '20' // Discard unchanged with heartbeat
                                    }
                                  ]
                                },
                                {
                                  label: t('Prometheus'),
                                  options: [
                                    {
                                      label: t('Prometheus pattern'),
                                      value: '22' // Prometheus pattern
                                    },
                                    {
                                      label: t('Prometheus to JSON'),
                                      value: '23' // Prometheus to JSON
                                    }
                                  ]
                                }
                              ]}
                              disabled={readOnly}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={9}>
                      {watch(`preprocessing.${index}.type`) === '5' && (
                        <Space.Compact block size="small">
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param1'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param1`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('pattern', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param2'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param2`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('output', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                        </Space.Compact>
                      )}
                      {watch(`preprocessing.${index}.type`) === '25' && (
                        <Space.Compact block size="small">
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param1'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param1`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('search string', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param2'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param2`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('replacement', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                        </Space.Compact>
                      )}
                      {(watch(`preprocessing.${index}.type`) === '4' ||
                        watch(`preprocessing.${index}.type`) === '2' ||
                        watch(`preprocessing.${index}.type`) === '3') && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('list of characters', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '11' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('XPath', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '12' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('$.path.to.node', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '24' && (
                        <Space.Compact block size="small">
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param1'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param1`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t(',', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param2'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param2`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('"', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                        </Space.Compact>
                      )}
                      {watch(`preprocessing.${index}.type`) === '1' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('number', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '21' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomTextarea
                                {...field}
                                placeholder={t('Script', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '13' && (
                        <Space.Compact block size="small">
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param1'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param1`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('min', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param2'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param2`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('max', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                        </Space.Compact>
                      )}
                      {(watch(`preprocessing.${index}.type`) === '14' ||
                        watch(`preprocessing.${index}.type`) === '15') && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('pattern', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '16' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('$.path.to.node', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '17' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('XPath', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '18' && (
                        <Space.Compact block size="small">
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param1'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param1`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('pattern', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param2'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param2`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('output', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                        </Space.Compact>
                      )}
                      {watch(`preprocessing.${index}.type`) === '20' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t('seconds', { ns: 'monitoring' })}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                      {watch(`preprocessing.${index}.type`) === '22' && (
                        <Space.Compact block size="small">
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param1'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param1`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('', { ns: 'monitoring' })}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param2'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param2`}
                              control={control}
                              render={({ field }) => (
                                <CustomSelect
                                  {...field}
                                  style={{ width: '100px' }}
                                  options={[
                                    {
                                      label: t('value'),
                                      value: 'value'
                                    },
                                    {
                                      label: t('label'),
                                      value: 'label'
                                    },
                                    {
                                      label: t('sum'),
                                      value: 'sum'
                                    },
                                    {
                                      label: t('min'),
                                      value: 'min'
                                    },
                                    {
                                      label: t('max'),
                                      value: 'max'
                                    },
                                    {
                                      label: t('avg'),
                                      value: 'avg'
                                    },
                                    {
                                      label: t('count'),
                                      value: 'count'
                                    }
                                  ]}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'param3'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.param3`}
                              control={control}
                              render={({ field }) => (
                                <CustomInput
                                  {...field}
                                  placeholder={t('<label name>', { ns: 'monitoring' })}
                                  disabled={watch(`preprocessing.${index}.param2`) !== 'label'}
                                />
                              )}
                            />
                          </Form.Item>
                        </Space.Compact>
                      )}
                      {watch(`preprocessing.${index}.type`) === '23' && (
                        <Form.Item
                          {...getValidationStatusForArray(errors, 'preprocessing', index, 'param1')}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.param1`}
                            control={control}
                            render={({ field }) => (
                              <CustomInput
                                {...field}
                                placeholder={t(
                                  '<metric name>{<label name>="<label value>", ...} == <value>',
                                  { ns: 'monitoring' }
                                )}
                                disabled={readOnly}
                              />
                            )}
                          />
                        </Form.Item>
                      )}
                    </Col>
                    <Col span={4}>
                      <Flex align="center" style={{ height: '100%' }}>
                        <Form.Item
                          {...getValidationStatusForArray(
                            errors,
                            'preprocessing',
                            index,
                            'on_fail'
                          )}
                          required={false}>
                          <Controller
                            name={`preprocessing.${index}.on_fail`}
                            control={control}
                            render={({ field }) => (
                              <CustomCheckbox
                                {...field}
                                checked={watch(`preprocessing.${index}.on_fail`) === true}
                                disabled={
                                  watch(`preprocessing.${index}.type`) === '25' ||
                                  watch(`preprocessing.${index}.type`) === '4' ||
                                  watch(`preprocessing.${index}.type`) === '2' ||
                                  watch(`preprocessing.${index}.type`) === '3' ||
                                  watch(`preprocessing.${index}.type`) === '21' ||
                                  watch(`preprocessing.${index}.type`) === '19' ||
                                  watch(`preprocessing.${index}.type`) === '20'
                                }
                              />
                            )}
                          />
                        </Form.Item>
                      </Flex>
                    </Col>
                    <Col span={4}>
                      <Flex align="center" style={{ height: '100%' }}>
                        <CustomButton
                          danger
                          size="small"
                          onClick={() => removepreprocessing(index)}
                          disabled={readOnly}>
                          {t('Remove')}
                        </CustomButton>
                      </Flex>
                    </Col>
                    {watch(`preprocessing.${index}.on_fail`) === true && (
                      <Col span={24}>
                        <Flex align="center" gap={'20px'}>
                          <Typography.Text>{t('Custom on fail')}</Typography.Text>
                          <Form.Item
                            {...getValidationStatusForArray(
                              errors,
                              'preprocessing',
                              index,
                              'error_handler'
                            )}
                            required={false}>
                            <Controller
                              name={`preprocessing.${index}.error_handler`}
                              control={control}
                              render={({ field }) => (
                                <CustomRadioButtons
                                  {...field}
                                  options={[
                                    {
                                      label: t('Discard value'),
                                      value: '1'
                                    },
                                    {
                                      label: t('Set value to'),
                                      value: '2'
                                    },
                                    {
                                      label: t('Set error to'),
                                      value: '3'
                                    }
                                  ]}
                                  disabled={readOnly}
                                />
                              )}
                            />
                          </Form.Item>
                          {(watch(`preprocessing.${index}.error_handler`) === '2' ||
                            watch(`preprocessing.${index}.error_handler`) === '3') && (
                            <Form.Item
                              {...getValidationStatusForArray(
                                errors,
                                'preprocessing',
                                index,
                                'error_handler_params'
                              )}
                              required={false}>
                              <Controller
                                name={`preprocessing.${index}.error_handler_params`}
                                control={control}
                                render={({ field }) => (
                                  <CustomInput
                                    {...field}
                                    placeholder={
                                      watch(`preprocessing.${index}.error_handler`) === '2'
                                        ? t('value')
                                        : t('error message')
                                    }
                                    disabled={readOnly}
                                  />
                                )}
                              />
                            </Form.Item>
                          )}
                        </Flex>
                        <Row gutter={[20, 20]}>
                          <Col span={10}></Col>
                          <Col span={8}></Col>
                        </Row>
                      </Col>
                    )}
                  </React.Fragment>
                );
              })}
              <Col span={24}>
                <CustomButton
                  type="primary"
                  size="small"
                  onClick={() => appendpreprocessing({ type: '5', error_handler: '1' })}
                  disabled={readOnly}>
                  {t('Add')}
                </CustomButton>
              </Col>
            </Row>
          </Flex>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]} style={{ marginTop: '40px' }}>
            <Col span={6}>
              <Form.Item
                label={t('Type of information', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'value_type')}
                required={true}>
                <Controller
                  name="value_type"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={[
                        { label: t('Numberic float'), value: '0' },
                        { label: t('Character'), value: '1' },
                        { label: t('Log'), value: '2' },
                        { label: t('Numeric unsigned'), value: '3' },
                        { label: t('Text'), value: '4' }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default PreprocessingForm;
