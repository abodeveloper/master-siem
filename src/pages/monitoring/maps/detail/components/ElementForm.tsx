import { yupResolver } from '@hookform/resolvers/yup';
import { Card, Col, Flex, Form, Modal, Row, Typography } from 'antd';
import { HostGroupMethods, HostMethods, MapMethods, TriggerMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInputNumber from 'components/form-elements/custom-input-number/CustomInputNumber';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import useOptions from 'hooks/api/useOptions';
import { get, isEmpty } from 'lodash';
import React, { useEffect, useState } from 'react';
import Draggable from 'react-draggable';
import { Controller, FormProvider, SubmitHandler, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';
import * as yup from 'yup';
import LinksForm from './LinksForm';

export function prepareMapElementDto(item: Record<string, any>) {
  const elementtype = get(item, 'elementtype');
  const label = get(item, 'label');
  const label_location = get(item, 'label_location');

  const x = get(item, 'x');
  const y = get(item, 'y');

  const hostid = get(item, 'hostid');
  const sysmapid = get(item, 'elements_sysmapid');
  const triggerids = get(item, 'triggerids').map((item: string) => {
    return {
      triggerid: item
    };
  });
  const groupid = get(item, 'groupid');

  const iconid_off = get(item, 'iconid_off');
  const iconid_on = get(item, 'iconid_on');
  const iconid_disabled = get(item, 'iconid_disabled');
  const iconid_maintenance = get(item, 'iconid_maintenance');

  const urls = get(item, 'urls', []).filter(
    ({ url, name }: Record<string, string>) => url.trim() && name.trim()
  );
  const tags = get(item, 'tags', []).filter(
    ({ tag, value }: Record<string, string>) => tag.trim() && value.trim()
  );

  return {
    ...(label && { label }),
    ...(label_location && { label_location }),
    ...(x && { x }),
    ...(y && { y }),
    ...(!isEmpty(urls) && { urls }),

    ...(elementtype && {
      elementtype,
      ...(elementtype == '4' && {
        ...(iconid_off && { iconid_off })
      }),
      ...(elementtype == '0' && {
        elements: [
          {
            ...(hostid && { hostid })
          }
        ],
        ...(!isEmpty(tags) && { tags }),
        ...(iconid_off && { iconid_off }),
        ...(iconid_on && { iconid_on }),
        ...(iconid_disabled && { iconid_disabled }),
        ...(iconid_maintenance && { iconid_maintenance })
      }),
      ...(elementtype == '1' && {
        elements: [
          {
            ...(sysmapid && { sysmapid })
          }
        ],
        ...(iconid_off && { iconid_off }),
        ...(iconid_on && { iconid_on }),
        ...(iconid_disabled && { iconid_disabled }),
        ...(iconid_maintenance && { iconid_maintenance })
      }),
      ...(elementtype == '2' && {
        elements: [...(!isEmpty(triggerids) && triggerids)],
        ...(iconid_off && { iconid_off }),
        ...(iconid_on && { iconid_on }),
        ...(iconid_disabled && { iconid_disabled }),
        ...(iconid_maintenance && { iconid_maintenance })
      }),
      ...(elementtype == '3' && {
        elements: [
          {
            ...(groupid && { groupid })
          }
        ],
        ...(!isEmpty(tags) && { tags }),
        ...(iconid_off && { iconid_off }),
        ...(iconid_on && { iconid_on }),
        ...(iconid_disabled && { iconid_disabled }),
        ...(iconid_maintenance && { iconid_maintenance })
      })
    })
  };
}

export function prepareMapElementForEditDto(item: Record<string, any>) {
  const hostid = get(item, 'elements[0].hostid');
  const sysmapid = get(item, 'elements[0].sysmapid');

  const triggerids = get(item, 'elements', []).map((item: object) => {
    return get(item, 'triggerid');
  });

  const groupid = get(item, 'elements[0].groupid');

  return {
    ...(item && { ...item }),
    ...(hostid && { hostid }),
    ...(sysmapid && { elements_sysmapid: sysmapid }),
    ...(triggerids && { triggerids }),
    ...(groupid && { groupid })
  };
}

export interface PropsInterface {
  selectedSelement?: any;
  setSelectedSelement?: any;
  removeElement?: any;
  mapTopology?: any;
  setMapTopology?: any;
}

const ElementForm: React.FC<PropsInterface> = ({
  selectedSelement = {},
  setSelectedSelement,
  removeElement,
  mapTopology,
  setMapTopology
}) => {
  const { t } = useTranslation();

  const [bounds, setBounds] = useState({
    left: 0,
    top: 0,
    bottom: 0,
    right: 0
  });
  const [disabled, setDisabled] = useState(false);
  const draggleRef = React.useRef<HTMLDivElement>(null);

  const onStart = (event: React.MouseEvent<HTMLElement, MouseEvent>, uiData: any) => {
    const { clientWidth, clientHeight } = window?.document?.documentElement;
    const targetRect = draggleRef.current?.getBoundingClientRect();
    if (!targetRect) return;

    setBounds({
      left: -targetRect.left + uiData.x,
      right: clientWidth - (targetRect.right - uiData.x),
      top: -targetRect.top + uiData.y,
      bottom: clientHeight - (targetRect.bottom - uiData.y)
    });
  };

  const onClose = () => {
    setSelectedSelement(null);
    reset({});
  };

  const validationSchema = yup.object().shape({});

  const resolver = yupResolver(validationSchema);

  const mainDefaultValues = {
    evaltype: '0'
  };

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues, ...prepareMapElementForEditDto(selectedSelement) },
    resolver
  });

  const { options: iconOptions } = useOptions({
    method: 'image.get',
    params: {},
    options: { label: 'name', value: 'imageid' }
  });

  const { options: hostOptions } = useOptions({
    method: HostMethods.hostGet,
    params: {},
    options: { label: 'name', value: 'hostid' }
  });

  const { options: hostGroupOptions } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {},
    options: { label: 'name', value: 'groupid' }
  });

  const { options: mapOptions } = useOptions({
    method: MapMethods.mapGet,
    params: {},
    options: { label: 'name', value: 'sysmapid' }
  });

  const { options: triggerOptions } = useOptions({
    method: TriggerMethods.triggerGet,
    params: {},
    options: { label: 'description', value: 'triggerid' }
  });

  const {
    control,
    watch,
    formState: { errors },
    reset,
    handleSubmit: handleFormSubmit
  } = methods;

  const onSubmit: SubmitHandler<any> = (values) => {
    const data = prepareMapElementDto(values);
    setMapTopology((prevMapTopology: object) => {
      return {
        ...prevMapTopology,
        selements: prevMapTopology.selements?.map((selement: any) =>
          selement.selementid === selectedSelement.selementid ? { ...selement, ...data } : selement
        )
      };
    });
  };

  useEffect(() => {
    const defaultData = prepareMapElementForEditDto({ ...selectedSelement });
    reset(defaultData);
  }, [selectedSelement, mapTopology]);

  const {
    fields: urlFields,
    append: appendUrl,
    remove: removeUrl
  } = useFieldArray({
    control,
    name: 'urls'
  });

  const {
    fields: tagFields,
    append: appendTag,
    remove: removeTag
  } = useFieldArray({
    control,
    name: 'tags'
  });

  const TAG_OPERATORS_OPTIONS = [
    {
      label: t('Exists'),
      value: '4'
    },
    {
      label: t('Equals'),
      value: '1'
    },
    {
      label: t('Contains'),
      value: '0'
    },
    {
      label: t('Does not exists'),
      value: '5'
    },
    {
      label: t('Does not equals'),
      value: '3'
    },
    {
      label: t('Does not contains'),
      value: '2'
    }
  ];

  const [linkedFields, setLinkedFields] = useState([]);

  useEffect(() => {
    const links = mapTopology?.links?.filter(
      (item: any) =>
        item?.selementid1 == selectedSelement?.selementid ||
        item?.selementid2 == selectedSelement?.selementid
    );
    setLinkedFields(links);
  }, [selectedSelement, mapTopology]);

  return (
    <NoMaskModal>
      <Modal
        title={
          <Typography.Title
            level={4}
            style={{ width: '100%', cursor: 'move', margin: 0 }}
            onMouseOver={() => setDisabled(false)}
            onMouseOut={() => setDisabled(true)}>
            {t('Map element', { ns: 'common' })}
          </Typography.Title>
        }
        width={1000}
        footer={null}
        mask={false}
        closable={false}
        getContainer={false}
        onCancel={onClose}
        maskClosable={false}
        open={selectedSelement}
        modalRender={(modal) => (
          <Draggable
            bounds={bounds}
            onStart={(event, uiData) => onStart(event, uiData)}
            disabled={disabled}>
            <div ref={draggleRef}>{modal}</div>
          </Draggable>
        )}>
        <Form
          layout="vertical"
          name="element-form"
          size="large"
          onFinish={handleFormSubmit(onSubmit)}>
          <FormProvider {...methods}>
            <Flex vertical gap={'32px'} style={{ marginTop: '20px' }}>
              <Row gutter={[20, 20]}>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Type', { ns: 'monitoring' })}
                        {...getValidationStatus(errors, 'elementtype')}
                        required={false}>
                        <Controller
                          name="elementtype"
                          control={control}
                          render={({ field }) => (
                            <CustomSelect
                              {...field}
                              options={[
                                {
                                  label: t('Host'),
                                  value: '0'
                                },
                                {
                                  label: t('Map'),
                                  value: '1'
                                },
                                {
                                  label: t('Trigger'),
                                  value: '2'
                                },
                                {
                                  label: t('Host group'),
                                  value: '3'
                                },
                                {
                                  label: t('Image'),
                                  value: '4'
                                }
                              ]}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={12}>
                      <Form.Item
                        label={t('Label', { ns: 'configuration' })}
                        {...getValidationStatus(errors, 'label')}
                        required={false}>
                        <Controller
                          name="label"
                          control={control}
                          render={({ field }) => <CustomInput {...field} />}
                        />
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>

                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Form.Item
                        label={t('Label location', { ns: 'monitoring' })}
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
                                  label: t('Default'),
                                  value: '-1'
                                },
                                {
                                  label: t('Bottom'),
                                  value: '0'
                                },
                                {
                                  label: t('Left'),
                                  value: '1'
                                },
                                {
                                  label: t('Right'),
                                  value: '2'
                                },
                                {
                                  label: t('Top'),
                                  value: '3'
                                }
                              ]}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item label={t('Coordinates', { ns: 'monitoring' })} required={false}>
                        <Row gutter={[20, 20]}>
                          <Col span={12}>
                            <Form.Item
                              label={t('X', { ns: 'monitoring' })}
                              {...getValidationStatus(errors, 'x')}
                              required={false}>
                              <Controller
                                name="x"
                                control={control}
                                render={({ field }) => <CustomInputNumber {...field} />}
                              />
                            </Form.Item>
                          </Col>
                          <Col span={12}>
                            <Form.Item
                              label={t('Y', { ns: 'monitoring' })}
                              {...getValidationStatus(errors, 'y')}
                              required={false}>
                              <Controller
                                name="y"
                                control={control}
                                render={({ field }) => <CustomInputNumber {...field} />}
                              />
                            </Form.Item>
                          </Col>
                        </Row>
                      </Form.Item>
                    </Col>
                  </Row>
                </Col>

                {watch('elementtype') === '0' && (
                  <>
                    <Col span={24}>
                      <Row gutter={[20, 20]}>
                        <Col span={24}>
                          <Form.Item
                            label={t('Host', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'hostid')}
                            required={true}>
                            <Controller
                              name="hostid"
                              control={control}
                              render={({ field }) => (
                                <CustomSelect {...field} options={hostOptions} />
                              )}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={24}>
                          <Card>
                            <Form.Item
                              label={t('Tags', { ns: 'monitoring' })}
                              {...getValidationStatus(errors, 'evaltype')}
                              required={false}>
                              <Row gutter={[10, 20]} style={{ marginTop: '15px' }}>
                                <Col span={24}>
                                  <Form.Item required={true}>
                                    <Controller
                                      name={'evaltype'}
                                      control={control}
                                      render={({ field }) => (
                                        <CustomRadioButtons
                                          {...field}
                                          options={[
                                            { label: t('And/Or'), value: '0' },
                                            { label: t('Or'), value: '2' }
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                {tagFields.map((item, index) => {
                                  return (
                                    <React.Fragment key={`${JSON.stringify(item)}`}>
                                      <Col span={8}>
                                        <Form.Item
                                          {...getValidationStatusForArray(
                                            errors,
                                            'tags',
                                            index,
                                            'tag'
                                          )}
                                          required={true}>
                                          <Controller
                                            name={`tags.${index}.tag`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput
                                                {...field}
                                                placeholder={t('Tag', { ns: 'monitoring' })}
                                              />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={6}>
                                        <Form.Item
                                          {...getValidationStatusForArray(
                                            errors,
                                            'tags',
                                            index,
                                            'operator'
                                          )}
                                          required={true}>
                                          <Controller
                                            name={`tags.${index}.operator`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomSelect
                                                options={TAG_OPERATORS_OPTIONS}
                                                {...field}
                                              />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={6}>
                                        <Form.Item
                                          {...getValidationStatusForArray(
                                            errors,
                                            'tags',
                                            index,
                                            'value'
                                          )}
                                          required={true}>
                                          <Controller
                                            name={`tags.${index}.value`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput
                                                {...field}
                                                placeholder={t('value', { ns: 'monitoring' })}
                                              />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={4}>
                                        <Flex align="center" style={{ height: '100%' }}>
                                          <CustomButton
                                            danger
                                            size="small"
                                            onClick={() => removeTag(index)}>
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
                                      appendTag({ tag: '', value: '', operator: '0' })
                                    }>
                                    {t('Add')}
                                  </CustomButton>
                                </Col>
                              </Row>
                            </Form.Item>
                          </Card>
                        </Col>
                      </Row>
                    </Col>
                  </>
                )}

                {watch('elementtype') === '1' && (
                  <>
                    <Col span={24}>
                      <Row gutter={[20, 20]}>
                        <Col span={24}>
                          <Form.Item
                            label={t('Map', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'elements_sysmapid')}
                            required={true}>
                            <Controller
                              name="elements_sysmapid"
                              control={control}
                              render={({ field }) => (
                                <CustomSelect {...field} options={mapOptions} />
                              )}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Col>
                  </>
                )}

                {watch('elementtype') === '2' && (
                  <>
                    <Col span={24}>
                      <Row gutter={[20, 20]}>
                        <Col span={24}>
                          <Form.Item
                            label={t('Trigger', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'triggerids')}
                            required={true}>
                            <Controller
                              name="triggerids"
                              control={control}
                              render={({ field }) => (
                                <CustomSelect {...field} options={triggerOptions} mode="multiple" />
                              )}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Col>
                  </>
                )}

                {watch('elementtype') === '3' && (
                  <>
                    <Col span={24}>
                      <Row gutter={[20, 20]}>
                        <Col span={24}>
                          <Form.Item
                            label={t('Host group', { ns: 'monitoring' })}
                            {...getValidationStatus(errors, 'groupid')}
                            required={true}>
                            <Controller
                              name="groupid"
                              control={control}
                              render={({ field }) => (
                                <CustomSelect {...field} options={hostGroupOptions} />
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
                    <Col span={24}>
                      <Card>
                        <Form.Item label={t('Icons', { ns: 'monitoring' })} required={false}>
                          <Row gutter={[20, 20]} style={{ marginTop: '15px' }}>
                            <Col span={12}>
                              <Form.Item
                                label={t('Default', { ns: 'monitoring' })}
                                {...getValidationStatus(errors, 'iconid_off')}
                                required={false}>
                                <Controller
                                  name="iconid_off"
                                  control={control}
                                  render={({ field }) => (
                                    <CustomSelect
                                      {...field}
                                      options={[
                                        { label: t('Default'), value: '0' },
                                        ...(iconOptions || [])
                                      ]}
                                    />
                                  )}
                                />
                              </Form.Item>
                            </Col>
                            {watch('elementtype') !== '4' && (
                              <>
                                <Col span={12}>
                                  <Form.Item
                                    label={t('Problem', { ns: 'monitoring' })}
                                    {...getValidationStatus(errors, 'iconid_on')}
                                    required={false}>
                                    <Controller
                                      name="iconid_on"
                                      control={control}
                                      render={({ field }) => (
                                        <CustomSelect
                                          {...field}
                                          options={[
                                            { label: t('Default'), value: '0' },
                                            ...(iconOptions || [])
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={12}>
                                  <Form.Item
                                    label={t('Maintenance', { ns: 'monitoring' })}
                                    {...getValidationStatus(errors, 'iconid_maintenance')}
                                    required={false}>
                                    <Controller
                                      name="iconid_maintenance"
                                      control={control}
                                      render={({ field }) => (
                                        <CustomSelect
                                          {...field}
                                          options={[
                                            { label: t('Default'), value: '0' },
                                            ...(iconOptions || [])
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={12}>
                                  <Form.Item
                                    label={t('Disabled', { ns: 'monitoring' })}
                                    {...getValidationStatus(errors, 'iconid_disabled')}
                                    required={false}>
                                    <Controller
                                      name="iconid_disabled"
                                      control={control}
                                      render={({ field }) => (
                                        <CustomSelect
                                          {...field}
                                          options={[
                                            { label: t('Default'), value: '0' },
                                            ...(iconOptions || [])
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                              </>
                            )}
                          </Row>
                        </Form.Item>
                      </Card>
                    </Col>
                  </Row>
                </Col>

                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={24}>
                      <Card>
                        <Form.Item label={t('URLs', { ns: 'monitoring' })} required={false}>
                          <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                            <Row gutter={[20, 20]}>
                              <Col span={9}>{t('Name')}</Col>
                              <Col span={12}>{t('URL')}</Col>
                              <Col span={3}>{t('Action')}</Col>
                            </Row>
                            <Row gutter={[20, 20]}>
                              {urlFields.map((item, index) => {
                                return (
                                  <React.Fragment key={`${JSON.stringify(item)}`}>
                                    <Col span={9}>
                                      <Form.Item
                                        {...getValidationStatusForArray(
                                          errors,
                                          'urls',
                                          index,
                                          'name'
                                        )}
                                        required={true}>
                                        <Controller
                                          name={`urls.${index}.name`}
                                          control={control}
                                          render={({ field }) => <CustomInput {...field} />}
                                        />
                                      </Form.Item>
                                    </Col>
                                    <Col span={12}>
                                      <Form.Item
                                        {...getValidationStatusForArray(
                                          errors,
                                          'urls',
                                          index,
                                          'url'
                                        )}
                                        required={true}>
                                        <Controller
                                          name={`urls.${index}.url`}
                                          control={control}
                                          render={({ field }) => <CustomInput {...field} />}
                                        />
                                      </Form.Item>
                                    </Col>

                                    <Col span={3}>
                                      <Flex align="center" style={{ height: '100%' }}>
                                        <CustomButton
                                          danger
                                          size="small"
                                          onClick={() => removeUrl(index)}>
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
                                    appendUrl({ name: '', url: '', elementtype: '0' })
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
                  <Form.Item>
                    <Flex align="center" justify="end" gap="16px">
                      <>
                        <CustomButton htmlType="button" onClick={onClose}>
                          {t('Close')}
                        </CustomButton>

                        <CustomModalConfirm
                          trigger={
                            <CustomButton danger>{t('Remove', { ns: 'common' })}</CustomButton>
                          }
                          quicklyClose={true}
                          onOk={() => {
                            removeElement();
                            onClose();
                          }}
                          content={String(t('Delete selected element ?', { ns: 'common' }))}
                        />

                        <CustomButton type="primary" htmlType="submit">
                          {t('Apply')}
                        </CustomButton>
                      </>
                    </Flex>
                  </Form.Item>
                </Col>

                {!isEmpty(linkedFields) && (
                  <Col span={24} style={{ marginTop: '20px' }}>
                    <LinksForm
                      linkedFields={linkedFields}
                      mapTopology={mapTopology}
                      setMapTopology={setMapTopology}
                      triggerOptions={triggerOptions}
                      iconOptions={iconOptions}
                    />
                  </Col>
                )}
              </Row>
            </Flex>
          </FormProvider>
        </Form>
      </Modal>
    </NoMaskModal>
  );
};

export default ElementForm;

const NoMaskModal = styled.div`
  .ant-modal-wrap {
    pointer-events: none; /* Modalning fon qismi bilan o‘zaro ta’sirni cheklaydi */
  }
  .ant-modal {
    pointer-events: none; /* Faqat modalning o‘zi ishlaydi */
  }
`;
