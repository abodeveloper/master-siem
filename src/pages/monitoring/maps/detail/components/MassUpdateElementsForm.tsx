import { yupResolver } from '@hookform/resolvers/yup';
import { Card, Col, Flex, Form, Modal, Row, Typography } from 'antd';
import { TriggerMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomModalConfirm from 'components/molecules/custom-modal-confirm/CustomModalConfirm';
import useOptions from 'hooks/api/useOptions';
import { get, isEmpty } from 'lodash';
import React, { useEffect, useState } from 'react';
import Draggable from 'react-draggable';
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import styled from 'styled-components';
import { getLabelFromValue, getValidationStatus } from 'utils/helper';
import * as yup from 'yup';
import LinksForm from './LinksForm';

export function prepareMapElementDto(item: Record<string, any>) {
  const label_status = get(item, 'label_status', false);
  const label = get(item, 'label');

  const label_location_status = get(item, 'label_location_status', false);
  const label_location = get(item, 'label_location');

  const iconid_off_status = get(item, 'iconid_off_status', false);
  const iconid_off = get(item, 'iconid_off');

  const iconid_on_status = get(item, 'iconid_on_status', false);
  const iconid_on = get(item, 'iconid_on');

  const iconid_disabled_status = get(item, 'iconid_disabled_status', false);
  const iconid_disabled = get(item, 'iconid_disabled');

  const iconid_maintenance_status = get(item, 'iconid_maintenance_status', false);
  const iconid_maintenance = get(item, 'iconid_maintenance');

  return {
    ...(label_status && label && { label }),
    ...(label_location_status && label_location && { label_location }),
    ...(iconid_off_status && iconid_off && { iconid_off }),
    ...(iconid_on_status && iconid_on && { iconid_on }),
    ...(iconid_maintenance_status && iconid_maintenance && { iconid_maintenance }),
    ...(iconid_disabled_status && iconid_disabled && { iconid_disabled })
  };
}

export interface PropsInterface {
  selectedSelements?: any;
  setSelectedSelement?: any;
  removeElement?: any;
  mapTopology?: any;
  setMapTopology?: any;
}

const MassUpdateElementsForm: React.FC<PropsInterface> = ({
  selectedSelements = [],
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
    label_status: false,
    label_location: '0',
    label_location_status: false,
    iconid_off: '0',
    iconid_on: '0',
    iconid_maintenance: '0',
    iconid_disabled: '0',
    iconid_off_status: false,
    iconid_on_status: false,
    iconid_maintenance_status: false,
    iconid_disabled_status: false
  };

  const methods = useForm<any>({
    defaultValues: { ...mainDefaultValues },
    resolver
  });

  const { options: iconOptions } = useOptions({
    method: 'image.get',
    params: {},
    options: { label: 'name', value: 'imageid' }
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
        selements: prevMapTopology.selements?.map((selement: any) => {
          // Agar `selectedSelements` ichida `selementid` mos bo'lsa, yangilashni amalga oshiring
          const isSelected = selectedSelements.some(
            (selected: any) => selected.selementid === selement.selementid
          );
          return isSelected ? { ...selement, ...data } : selement;
        })
      };
    });
  };

  const ELEMENTY_TYPE = [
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
  ];

  const [linkedFields, setLinkedFields] = useState([]);

  useEffect(() => {
    if (selectedSelements && mapTopology?.links) {
      const links = mapTopology.links.filter((item: any) =>
        selectedSelements.some(
          (selected: any) =>
            item?.selementid1 === selected.selementid || item?.selementid2 === selected.selementid
        )
      );
      setLinkedFields(links);
    } else {
      setLinkedFields([]); // Agar tanlangan elementlar yoki linklar yo'q bo'lsa, bo'sh qilib qo'ying
    }
  }, [selectedSelements, mapTopology]);

  return (
    <NoMaskModal>
      <Modal
        title={
          <Typography.Title
            level={4}
            style={{ width: '100%', cursor: 'move', margin: 0 }}
            onMouseOver={() => setDisabled(false)}
            onMouseOut={() => setDisabled(true)}>
            {t('Mass update elements', { ns: 'common' })}
          </Typography.Title>
        }
        width={1000}
        footer={null}
        mask={false}
        closable={false}
        getContainer={false}
        onCancel={onClose}
        maskClosable={false}
        open={selectedSelements}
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
                  <Card>
                    <Form.Item
                      label={t('Selected elements', { ns: 'monitoring' })}
                      required={false}>
                      <Row gutter={[20, 20]} style={{ marginTop: '15px' }}>
                        <Col span={24}>
                          <Flex vertical gap={'large'}>
                            <Row gutter={[20, 20]}>
                              <Col span={12}>{t('Type')}</Col>
                              <Col span={12}>{t('Name')}</Col>
                            </Row>
                            <Row gutter={[20, 20]}>
                              {selectedSelements?.map((item, index) => {
                                return (
                                  <React.Fragment key={`${JSON.stringify(item)}`}>
                                    <Col span={12}>
                                      <Typography.Text>
                                        <div>
                                          {getLabelFromValue(
                                            ELEMENTY_TYPE,
                                            get(item, 'elementtype')
                                          )}
                                        </div>
                                      </Typography.Text>
                                    </Col>
                                    <Col span={12}>
                                      <Typography.Text>
                                        <div>
                                          {getLabelFromValue(iconOptions, get(item, 'iconid_off'))}
                                        </div>
                                      </Typography.Text>
                                    </Col>
                                  </React.Fragment>
                                );
                              })}
                            </Row>
                          </Flex>
                        </Col>
                      </Row>
                    </Form.Item>
                  </Card>
                </Col>

                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={12}>
                      <Row gutter={[0, 0]}>
                        <Col span={24}>
                          <Form.Item
                            label={t('Label', { ns: 'configuration' })}
                            {...getValidationStatus(errors, 'label')}
                            required={false}>
                            <Controller
                              name="label"
                              control={control}
                              render={({ field }) => (
                                <CustomInput {...field} disabled={!watch('label_status')} />
                              )}
                            />
                          </Form.Item>
                        </Col>
                        <Col span={24}>
                          <Form.Item
                            label={''}
                            {...getValidationStatus(errors, 'label_status')}
                            required={false}>
                            <Controller
                              name="label_status"
                              control={control}
                              render={({ field }) => <CustomSwitch {...field} />}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Col>

                    <Col span={12}>
                      <Row gutter={[0, 0]}>
                        <Col span={24}>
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
                                  disabled={!watch('label_location_status')}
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
                          <Form.Item
                            label={''}
                            {...getValidationStatus(errors, 'label_location_status')}
                            required={false}>
                            <Controller
                              name="label_location_status"
                              control={control}
                              render={({ field }) => <CustomSwitch {...field} />}
                            />
                          </Form.Item>
                        </Col>
                      </Row>
                    </Col>
                  </Row>
                </Col>

                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={24}>
                      <Card>
                        <Form.Item label={t('Icons', { ns: 'monitoring' })} required={false}>
                          <Row gutter={[20, 20]} style={{ marginTop: '15px' }}>
                            <Col span={12}>
                              <Row gutter={[0, 0]}>
                                <Col span={24}>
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
                                          disabled={!watch('iconid_off_status')}
                                          options={[
                                            { label: t('Default'), value: '0' },
                                            ...(iconOptions || [])
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={24}>
                                  <Form.Item
                                    label={''}
                                    {...getValidationStatus(errors, 'iconid_off_status')}
                                    required={false}>
                                    <Controller
                                      name="iconid_off_status"
                                      control={control}
                                      render={({ field }) => <CustomSwitch {...field} />}
                                    />
                                  </Form.Item>
                                </Col>
                              </Row>
                            </Col>

                            <Col span={12}>
                              <Row gutter={[0, 0]}>
                                <Col span={24}>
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
                                          disabled={!watch('iconid_on_status')}
                                          options={[
                                            { label: t('Default'), value: '0' },
                                            ...(iconOptions || [])
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={24}>
                                  <Form.Item
                                    label={''}
                                    {...getValidationStatus(errors, 'iconid_on_status')}
                                    required={false}>
                                    <Controller
                                      name="iconid_on_status"
                                      control={control}
                                      render={({ field }) => <CustomSwitch {...field} />}
                                    />
                                  </Form.Item>
                                </Col>
                              </Row>
                            </Col>

                            <Col span={12}>
                              <Row gutter={[0, 0]}>
                                <Col span={24}>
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
                                          disabled={!watch('iconid_maintenance_status')}
                                          options={[
                                            { label: t('Default'), value: '0' },
                                            ...(iconOptions || [])
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={24}>
                                  <Form.Item
                                    label={''}
                                    {...getValidationStatus(errors, 'iconid_maintenance_status')}
                                    required={false}>
                                    <Controller
                                      name="iconid_maintenance_status"
                                      control={control}
                                      render={({ field }) => <CustomSwitch {...field} />}
                                    />
                                  </Form.Item>
                                </Col>
                              </Row>
                            </Col>

                            <Col span={12}>
                              <Row gutter={[0, 0]}>
                                <Col span={24}>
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
                                          disabled={!watch('iconid_disabled_status')}
                                          options={[
                                            { label: t('Default'), value: '0' },
                                            ...(iconOptions || [])
                                          ]}
                                        />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={24}>
                                  <Form.Item
                                    label={''}
                                    {...getValidationStatus(errors, 'iconid_disabled_status')}
                                    required={false}>
                                    <Controller
                                      name="iconid_disabled_status"
                                      control={control}
                                      render={({ field }) => <CustomSwitch {...field} />}
                                    />
                                  </Form.Item>
                                </Col>
                              </Row>
                            </Col>
                          </Row>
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

export default MassUpdateElementsForm;

const NoMaskModal = styled.div`
  .ant-modal-wrap {
    pointer-events: none; /* Modalning fon qismi bilan o‘zaro ta’sirni cheklaydi */
  }
  .ant-modal {
    pointer-events: none; /* Faqat modalning o‘zi ishlaydi */
  }
`;
