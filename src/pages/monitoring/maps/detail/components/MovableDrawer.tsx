import React, { useState } from 'react';
import { Drawer, Button } from 'antd';
import Draggable from 'react-draggable';

const MovableDrawer = () => {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleDrag = (e: any, data: any) => {
    setPosition({ x: data.x, y: data.y });
  };

  return (
    <Form layout="vertical" name="element-form" size="large" onFinish={handleFormSubmit(onSubmit)}>
      <FormProvider {...methods}>
        <Flex vertical gap={'32px'}>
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
                          render={({ field }) => <CustomSelect {...field} options={hostOptions} />}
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
                                      {...getValidationStatusForArray(errors, 'tags', index, 'tag')}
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
                                onClick={() => appendTag({ tag: '', value: '', operator: '0' })}>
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
                          render={({ field }) => <CustomSelect {...field} options={mapOptions} />}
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
                                    {...getValidationStatusForArray(errors, 'urls', index, 'name')}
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
                                    {...getValidationStatusForArray(errors, 'urls', index, 'url')}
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
                              onClick={() => appendUrl({ name: '', url: '', elementtype: '0' })}>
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

          <Form.Item>
            <Flex align="center" justify="end" gap="16px">
              <>
                <CustomButton htmlType="button" onClick={onClose}>
                  {t('Close')}
                </CustomButton>

                <CustomModalConfirm
                  trigger={<CustomButton danger>{t('Remove', { ns: 'common' })}</CustomButton>}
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
        </Flex>
      </FormProvider>
    </Form>
  );
};

export default MovableDrawer;
