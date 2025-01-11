import { Card, Col, Flex, Form, Row } from 'antd';
import { UserMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInputNumber from 'components/form-elements/custom-input-number/CustomInputNumber';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import React from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const MapForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const { options: usersOptions } = useOptions({
    method: UserMethods.userGet,
    params: { output: ['name', 'userid'] },
    options: { label: 'name', value: 'userid' }
  });

  const { options: imageOptions } = useOptions({
    method: 'image.get',
    params: {
      output: 'extend',
      select_image: true,
      filter: {
        imagetype: '2'
      }
    },
    options: { label: 'name', value: 'imageid' }
  });

  const {
    fields: urlFields,
    append: appendUrl,
    remove: removeUrl
  } = useFieldArray({
    control,
    name: 'urls'
  });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Owner', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'userid')}
                required={true}>
                <Controller
                  name="userid"
                  control={control}
                  render={({ field }) => <CustomSelect {...field} options={usersOptions} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Name', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'name')}
                required={true}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Width', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'width')}
                required={true}>
                <Controller
                  name="width"
                  control={control}
                  render={({ field }) => <CustomInputNumber {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Height', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'height')}
                required={true}>
                <Controller
                  name="height"
                  control={control}
                  render={({ field }) => <CustomInputNumber {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Background image', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'backgroundid')}
                required={true}>
                <Controller
                  name="backgroundid"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={[{ label: t('No image'), value: '0' }, ...imageOptions]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Icon highlight', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'highlight')}
                required={false}>
                <Controller
                  name="highlight"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Mark elements on trigger status change', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'markelements')}
                required={false}>
                <Controller
                  name="markelements"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={18}>
              <Form.Item
                label={t('Display problems', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'expandproblem')}
                required={false}>
                <Controller
                  name="expandproblem"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        {
                          label: t('Expand single problems', { ns: 'monitoring' }),
                          value: '1'
                        },
                        {
                          label: t('Number of problems', { ns: 'monitoring' }),
                          value: '0'
                        },
                        {
                          label: t('Number of problems and expand most critical one', {
                            ns: 'monitoring'
                          }),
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

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Advanced labels', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'label_format')}
                required={false}>
                <Controller
                  name="label_format"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {watch('label_format') == true && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Host group label type', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'label_type_hostgroup')}
                    required={false}>
                    <Flex gap={'20px'} vertical>
                      <Controller
                        name="label_type_hostgroup"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              {
                                label: t('Label', { ns: 'monitoring' }),
                                value: '0'
                              },
                              {
                                label: t('Element name', { ns: 'monitoring' }),
                                value: '2'
                              },
                              {
                                label: t('Status only', { ns: 'monitoring' }),
                                value: '3'
                              },
                              {
                                label: t('Nothing', { ns: 'monitoring' }),
                                value: '4'
                              },
                              {
                                label: t('Custom', { ns: 'monitoring' }),
                                value: '5'
                              }
                            ]}
                          />
                        )}
                      />
                      {watch('label_type_hostgroup') == '5' && (
                        <Controller
                          name="label_string_hostgroup"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      )}
                    </Flex>
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Host label type', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'label_type_host')}
                    required={false}>
                    <Flex gap={'20px'} vertical>
                      <Controller
                        name="label_type_host"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              {
                                label: t('Label', { ns: 'monitoring' }),
                                value: '0'
                              },
                              {
                                label: t('Element name', { ns: 'monitoring' }),
                                value: '2'
                              },
                              {
                                label: t('Status only', { ns: 'monitoring' }),
                                value: '3'
                              },
                              {
                                label: t('Nothing', { ns: 'monitoring' }),
                                value: '4'
                              },
                              {
                                label: t('Custom', { ns: 'monitoring' }),
                                value: '5'
                              }
                            ]}
                          />
                        )}
                      />
                      {watch('label_type_host') == '5' && (
                        <Controller
                          name="label_string_host"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      )}
                    </Flex>
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Trigger label type', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'label_type_trigger')}
                    required={false}>
                    <Flex gap={'20px'} vertical>
                      <Controller
                        name="label_type_trigger"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              {
                                label: t('Label', { ns: 'monitoring' }),
                                value: '0'
                              },
                              {
                                label: t('Element name', { ns: 'monitoring' }),
                                value: '2'
                              },
                              {
                                label: t('Status only', { ns: 'monitoring' }),
                                value: '3'
                              },
                              {
                                label: t('Nothing', { ns: 'monitoring' }),
                                value: '4'
                              },
                              {
                                label: t('Custom', { ns: 'monitoring' }),
                                value: '5'
                              }
                            ]}
                          />
                        )}
                      />
                      {watch('label_type_trigger') == '5' && (
                        <Controller
                          name="label_string_trigger"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      )}
                    </Flex>
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Map label type', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'label_type_map')}
                    required={false}>
                    <Flex gap={'20px'} vertical>
                      <Controller
                        name="label_type_map"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              {
                                label: t('Label', { ns: 'monitoring' }),
                                value: '0'
                              },
                              {
                                label: t('Element name', { ns: 'monitoring' }),
                                value: '2'
                              },
                              {
                                label: t('Status only', { ns: 'monitoring' }),
                                value: '3'
                              },
                              {
                                label: t('Nothing', { ns: 'monitoring' }),
                                value: '4'
                              },
                              {
                                label: t('Custom', { ns: 'monitoring' }),
                                value: '5'
                              }
                            ]}
                          />
                        )}
                      />
                      {watch('label_type_map') == '5' && (
                        <Controller
                          name="label_string_map"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      )}
                    </Flex>
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Image label type', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'label_type_image')}
                    required={false}>
                    <Flex gap={'20px'} vertical>
                      <Controller
                        name="label_type_image"
                        control={control}
                        render={({ field }) => (
                          <CustomSelect
                            {...field}
                            options={[
                              {
                                label: t('Label', { ns: 'monitoring' }),
                                value: '0'
                              },
                              {
                                label: t('Element name', { ns: 'monitoring' }),
                                value: '2'
                              },
                              {
                                label: t('Status only', { ns: 'monitoring' }),
                                value: '3'
                              },
                              {
                                label: t('Nothing', { ns: 'monitoring' }),
                                value: '4'
                              },
                              {
                                label: t('Custom', { ns: 'monitoring' }),
                                value: '5'
                              }
                            ]}
                          />
                        )}
                      />
                      {watch('label_type_image') == '5' && (
                        <Controller
                          name="label_string_image"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      )}
                    </Flex>
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('label_format') == false && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Map element label type', { ns: 'monitoring' })}
                    {...getValidationStatus(errors, 'label_type')}
                    required={false}>
                    <Controller
                      name="label_type"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          options={[
                            {
                              label: t('Label', { ns: 'monitoring' }),
                              value: '0'
                            },
                            {
                              label: t('IP address', { ns: 'monitoring' }),
                              value: '1'
                            },
                            {
                              label: t('Element name', { ns: 'monitoring' }),
                              value: '2'
                            },
                            {
                              label: t('Status only', { ns: 'monitoring' }),
                              value: '3'
                            },
                            {
                              label: t('Nothing', { ns: 'monitoring' }),
                              value: '4'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Map element label location', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'label_location')}
                required={false}>
                <Controller
                  name="label_location"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={[
                        {
                          label: t('Bottom', { ns: 'monitoring' }),
                          value: '0'
                        },
                        {
                          label: t('Left', { ns: 'monitoring' }),
                          value: '1'
                        },
                        {
                          label: t('Right', { ns: 'monitoring' }),
                          value: '2'
                        },
                        {
                          label: t('Top', { ns: 'monitoring' }),
                          value: '3'
                        }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Problem display', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'show_unack')}
                required={false}>
                <Controller
                  name="show_unack"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={[
                        {
                          label: t('All', { ns: 'monitoring' }),
                          value: '0'
                        },
                        {
                          label: t('Unacknowledged only', { ns: 'monitoring' }),
                          value: '1'
                        },
                        {
                          label: t('Separately', { ns: 'monitoring' }),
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

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Minimum severity', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'severity_min')}
                required={false}>
                <Controller
                  name="severity_min"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        {
                          label: t('Not classified', { ns: 'monitoring' }),
                          value: '0'
                        },
                        {
                          label: t('Information', { ns: 'monitoring' }),
                          value: '1'
                        },
                        {
                          label: t('Warning', { ns: 'monitoring' }),
                          value: '2'
                        },
                        {
                          label: t('Average', { ns: 'monitoring' }),
                          value: '3'
                        },
                        {
                          label: t('High', { ns: 'monitoring' }),
                          value: '4'
                        },
                        {
                          label: t('Disaster', { ns: 'monitoring' }),
                          value: '5'
                        }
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
            <Col span={6}>
              <Form.Item
                label={t('Show suppressed problems', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'show_suppressed')}
                required={false}>
                <Controller
                  name="show_suppressed"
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
              <Card>
                <Form.Item label={t('URLs', { ns: 'monitoring' })} required={false}>
                  <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                    <Row gutter={[20, 20]}>
                      <Col span={7}>{t('Name')}</Col>
                      <Col span={10}>{t('URL')}</Col>
                      <Col span={4}>{t('Element')}</Col>
                      <Col span={3}>{t('Action')}</Col>
                    </Row>
                    <Row gutter={[20, 20]}>
                      {urlFields.map((item, index) => {
                        return (
                          <React.Fragment key={`${JSON.stringify(item)}`}>
                            <Col span={7}>
                              <Form.Item
                                {...getValidationStatusForArray(errors, 'urls', index, 'name')}
                                required={true}>
                                <Controller
                                  name={`urls.${index}.name`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomInput {...field} disabled={readOnly} />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={10}>
                              <Form.Item
                                {...getValidationStatusForArray(errors, 'urls', index, 'url')}
                                required={true}>
                                <Controller
                                  name={`urls.${index}.url`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomInput {...field} disabled={readOnly} />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={4}>
                              <Form.Item
                                {...getValidationStatusForArray(
                                  errors,
                                  'urls',
                                  index,
                                  'elementtype'
                                )}
                                required={true}>
                                <Controller
                                  name={`urls.${index}.elementtype`}
                                  control={control}
                                  render={({ field }) => (
                                    <CustomSelect
                                      {...field}
                                      options={[
                                        {
                                          label: t('Host', { ns: 'monitoring' }),
                                          value: '0'
                                        },
                                        {
                                          label: t('Host group', { ns: 'monitoring' }),
                                          value: '3'
                                        },
                                        {
                                          label: t('Image', { ns: 'monitoring' }),
                                          value: '4'
                                        },
                                        {
                                          label: t('Map', { ns: 'monitoring' }),
                                          value: '1'
                                        },
                                        {
                                          label: t('Trigger', { ns: 'monitoring' }),
                                          value: '2'
                                        }
                                      ]}
                                      disabled={readOnly}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            <Col span={3}>
                              <Flex align="center" style={{ height: '100%' }}>
                                <CustomButton
                                  danger
                                  size="small"
                                  onClick={() => removeUrl(index)}
                                  disabled={readOnly}>
                                  {t('Remove')}
                                </CustomButton>
                              </Flex>
                            </Col>
                          </React.Fragment>
                        );
                      })}
                      <Col span={24}>
                        <CustomButton
                          type="primary"
                          size="small"
                          onClick={() => appendUrl({ name: '', url: '', elementtype: '0' })}
                          disabled={readOnly}>
                          {t('Add')}
                        </CustomButton>
                      </Col>
                    </Row>
                  </Flex>
                </Form.Item>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default MapForm;
