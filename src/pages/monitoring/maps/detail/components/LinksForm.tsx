import { yupResolver } from '@hookform/resolvers/yup';
import { Card, Col, Flex, Form, Row, Typography } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomColorPicker from 'components/form-elements/custom-color-picker/CustomColorPicker';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { get, isEmpty } from 'lodash';
import { sanitizeColor } from 'pages/administration/general/trigger-displaying-options/forms/UpdateForm';
import React, { useEffect, useState } from 'react';
import { Controller, FormProvider, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getLabelFromValue, getValidationStatus, getValidationStatusForArray } from 'utils/helper';
import * as yup from 'yup';

export function prepareMapLinkDto(item: Record<string, any>) {
  const selement1 = get(item, 'selement1');
  const selement2 = get(item, 'selement2');
  const color = get(item, 'color', '');
  const drawtype = get(item, 'drawtype');
  const label = get(item, 'label');

  const linktriggers = get(item, 'linktriggers', []).filter(
    ({ triggerid, drawtype, color }: Record<string, string>) => triggerid.trim() && drawtype.trim()
  );

  const mappedlinktriggers = linktriggers.map((item: any) => {
    const triggerid = get(item, 'triggerid');
    const drawtype = get(item, 'drawtype');
    const color = get(item, 'color', '');
    return {
      ...(triggerid && { triggerid }),
      ...(drawtype && { drawtype }),
      color: sanitizeColor(color)
    };
  });

  return {
    ...item,
    ...(selement1 && { selement1 }),
    ...(selement2 && { selement2 }),
    ...(color && { color: sanitizeColor(color) }),
    ...(drawtype && { drawtype }),
    ...(label && { label }),
    ...(!isEmpty(mappedlinktriggers) && { linktriggers: mappedlinktriggers })
  };
}

export function prepareMapLinkForEditDto(item: Record<string, any>) {
  return {
    ...(item && { ...item })
  };
}

export interface PropsInterface {
  mapTopology?: any;
  setMapTopology?: any;
  triggerOptions?: any;
  iconOptions?: any;
  linkedFields?: any;
}

const LinksForm: React.FC<PropsInterface> = ({
  mapTopology,
  setMapTopology,
  triggerOptions,
  iconOptions,
  linkedFields
}) => {
  const { t } = useTranslation();

  const validationSchema = yup.object().shape({});

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {};

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues },
    resolver
  });

  const {
    control,
    watch,
    formState: { errors },
    reset,
    handleSubmit: handleFormSubmit
  } = methods;

  const {
    fields: linkTriggerFields,
    append: appendLinktrigger,
    remove: removeLinkTrigger
  } = useFieldArray({
    control,
    name: 'linktriggers'
  });

  const onSubmit: SubmitHandler<any> = (values) => {
    const data = prepareMapLinkDto(values);
    setMapTopology((prevMapTopology: object) => {
      return {
        ...prevMapTopology,
        links: prevMapTopology.links?.map((link: any) =>
          link.linkid === editId ? { ...link, ...data } : link
        )
      };
    });
    setEditId(null);
  };

  const [editId, setEditId] = useState<number | null | string>(null);

  const handleEdit = (id: string) => {
    setEditId(id);
  };

  const handleCancel = () => {
    setEditId(null);
  };

  const handleRemove = () => {
    setMapTopology((prevMapTopology: object) => {
      return {
        ...prevMapTopology,
        links: prevMapTopology.links?.filter((link: any) => link.linkid !== editId)
      };
    });
    setEditId(null);
  };

  useEffect(() => {
    const link = !isEmpty(linkedFields) ? linkedFields.find((item) => item.linkid === editId) : {};
    const defaultData = prepareMapLinkForEditDto(link);
    reset(defaultData);
  }, [editId]);

  return (
    <>
      {!isEmpty(linkedFields) && (
        <Card>
          <Form.Item label={t('Links', { ns: 'monitoring' })} required={false}>
            <Row gutter={[20, 20]}>
              <Col span={24}>
                <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                  <Row gutter={[20, 20]}>
                    <Col span={9}>{t('Element name')}</Col>
                    <Col span={12}>{t('Link indicators')}</Col>
                    <Col span={3}>{t('Action')}</Col>
                  </Row>
                  <Row gutter={[20, 20]}>
                    {linkedFields?.map((item, index) => {
                      const icon = mapTopology.selements.find(
                        (it: any) => it.selementid === get(item, 'selementid1')
                      ).iconid_off;

                      return (
                        <React.Fragment key={`${JSON.stringify(item)}`}>
                          <Col span={9}>
                            <Typography.Text>
                              <div>{getLabelFromValue(iconOptions, icon)}</div>
                            </Typography.Text>
                          </Col>
                          <Col span={12}>
                            <Typography.Text>
                              {!isEmpty(get(item, 'linktriggers', [])) &&
                                get(item, 'linktriggers', []).map((trigger) => {
                                  return (
                                    <Typography.Text style={{ display: 'block' }}>
                                      {getLabelFromValue(triggerOptions, get(trigger, 'triggerid'))}
                                    </Typography.Text>
                                  );
                                })}
                            </Typography.Text>
                          </Col>
                          <Col span={3}>
                            <Flex align="center" style={{ height: '100%' }}>
                              <CustomButton
                                size="small"
                                onClick={() => handleEdit(get(item, 'linkid'))}>
                                {t('Edit')}
                              </CustomButton>
                            </Flex>
                          </Col>
                        </React.Fragment>
                      );
                    })}
                  </Row>
                </Flex>
              </Col>

              {editId !== null && (
                <Col span={24}>
                  <Form layout="vertical" name="element-form" size="large">
                    <FormProvider {...methods}>
                      <Row gutter={[20, 20]} style={{ marginTop: '20px' }}>
                        <Col span={24}>
                          <Form.Item
                            label={t('Label', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'link')}
                            required={false}>
                            <Controller
                              name="label"
                              control={control}
                              render={({ field }) => <CustomInput {...field} />}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item
                            label={t('Type (OK)', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'drawtype')}
                            required={false}>
                            <Controller
                              name="drawtype"
                              control={control}
                              render={({ field }) => (
                                <CustomSelect
                                  options={[
                                    {
                                      label: t('Line'),
                                      value: '0'
                                    },
                                    {
                                      label: t('Bold line'),
                                      value: '2'
                                    },
                                    {
                                      label: t('Dotted line'),
                                      value: '3'
                                    },
                                    {
                                      label: t('Dashed line'),
                                      value: '4'
                                    }
                                  ]}
                                  {...field}
                                />
                              )}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={12}>
                          <Form.Item
                            label={t('Color', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'color')}
                            required={true}>
                            <Controller
                              name="color"
                              control={control}
                              render={({ field }) => <CustomColorPicker {...field} />}
                            />
                          </Form.Item>
                        </Col>

                        <Col span={24}>
                          <Row gutter={[20, 20]}>
                            <Col span={24}>
                              <Card>
                                <Form.Item
                                  label={t('Link indicators', { ns: 'monitoring' })}
                                  required={false}>
                                  <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                                    <Row gutter={[20, 20]}>
                                      <Col span={11}>{t('Trigger')}</Col>
                                      <Col span={6}>{t('Type')}</Col>
                                      <Col span={4}>{t('Color')}</Col>
                                      <Col span={3}>{t('Action')}</Col>
                                    </Row>
                                    <Row gutter={[20, 20]}>
                                      {linkTriggerFields.map((item, index) => {
                                        return (
                                          <React.Fragment key={`${JSON.stringify(item)}`}>
                                            <Col span={11}>
                                              <Form.Item
                                                {...getValidationStatusForArray(
                                                  errors,
                                                  'linktriggers',
                                                  index,
                                                  'triggerid'
                                                )}
                                                required={true}>
                                                <Controller
                                                  name={`linktriggers.${index}.triggerid`}
                                                  control={control}
                                                  render={({ field }) => {
                                                    // Formadagi tanlangan userGroupId larni olish
                                                    const selectedUserIds =
                                                      watch('linktriggers')?.map(
                                                        (item: any) => item.userid
                                                      ) || [];

                                                    // Joriy tanlangan option va tanlanmaganlarni birlashtirish
                                                    const filteredOptions = [
                                                      ...(triggerOptions || []).filter(
                                                        (opt) =>
                                                          !selectedUserIds.includes(opt.value) ||
                                                          opt.value === field.value // Tanlanmagan yoki joriy tanlangan
                                                      )
                                                    ];
                                                    return (
                                                      <CustomSelect
                                                        {...field}
                                                        options={filteredOptions} // Filtrlangan optionlarni ko'rsatish
                                                      />
                                                    );
                                                  }}
                                                />
                                              </Form.Item>
                                            </Col>
                                            <Col span={6}>
                                              <Form.Item
                                                {...getValidationStatusForArray(
                                                  errors,
                                                  'linktriggers',
                                                  index,
                                                  'drawtype'
                                                )}
                                                required={true}>
                                                <Controller
                                                  name={`linktriggers.${index}.drawtype`}
                                                  control={control}
                                                  render={({ field }) => (
                                                    <CustomSelect
                                                      options={[
                                                        {
                                                          label: t('Line'),
                                                          value: '0'
                                                        },
                                                        {
                                                          label: t('Bold line'),
                                                          value: '2'
                                                        },
                                                        {
                                                          label: t('Dotted line'),
                                                          value: '3'
                                                        },
                                                        {
                                                          label: t('Dashed line'),
                                                          value: '4'
                                                        }
                                                      ]}
                                                      {...field}
                                                    />
                                                  )}
                                                />
                                              </Form.Item>
                                            </Col>
                                            <Col span={4}>
                                              <Form.Item
                                                {...getValidationStatusForArray(
                                                  errors,
                                                  'linktriggers',
                                                  index,
                                                  'color'
                                                )}
                                                required={true}>
                                                <Controller
                                                  name={`linktriggers.${index}.color`}
                                                  control={control}
                                                  render={({ field }) => (
                                                    <CustomColorPicker {...field} />
                                                  )}
                                                />
                                              </Form.Item>
                                            </Col>

                                            <Col span={3}>
                                              <Flex align="center" style={{ height: '100%' }}>
                                                <CustomButton
                                                  danger
                                                  size="small"
                                                  onClick={() => removeLinkTrigger(index)}>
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
                                          onClick={() =>
                                            appendLinktrigger({ drawtype: '0', color: '#000000' })
                                          }>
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

                        <Col span={24}>
                          <Flex align="center" justify="start" gap="16px">
                            <>
                              <CustomButton
                                onClick={() => handleFormSubmit(onSubmit)()}
                                size="middle"
                                type="primary"
                                htmlType="button">
                                {t('Apply')}
                              </CustomButton>
                              <CustomButton size="middle" danger onClick={() => handleRemove()}>
                                {t('Remove', { ns: 'common' })}
                              </CustomButton>
                              <CustomButton
                                size="middle"
                                htmlType="button"
                                onClick={() => handleCancel()}>
                                {t('Close')}
                              </CustomButton>
                            </>
                          </Flex>
                        </Col>
                      </Row>
                    </FormProvider>
                  </Form>
                </Col>
              )}
            </Row>
          </Form.Item>
        </Card>
      )}
    </>
  );
};

export default LinksForm;
