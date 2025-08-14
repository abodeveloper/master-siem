import type { MenuProps } from 'antd';
import { Col, Dropdown, Flex, Form, Row } from 'antd';
import { HostGroupMethods, ProxyMethods, TemplateMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomRadio from 'components/form-elements/custom-radio/CustomRadio';
import CustomSelectWithFilter from 'components/form-elements/custom-select-with-filter/CustomSelectWithFilter';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-with-check-modal/CustomSelectWithCheckModal';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import CardForForm from 'components/molecules/card-for-form/CardForForm';
import { group } from 'console';
import useOptions from 'hooks/api/useOptions';
import { get, isArray, isEmpty } from 'lodash';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const HostForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const { options: hostGroupsOptions } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: { output: ['name', 'groupid'] },
    options: { label: 'name', value: 'groupid' }
  });

  const { options: proxyOptions } = useOptions({
    method: ProxyMethods.proxyGet,
    params: { output: ['host', 'proxyid'] },
    options: { label: 'host', value: 'proxyid' }
  });

  const { options: templatesOptions } = useOptions({
    method: TemplateMethods.templateGet,
    params: { output: ['name', 'templateid'], selectGroups: ['name', 'groupid'] },
    options: { label: 'name', value: 'templateid' }
  });

  const {
    fields: interfaces,
    append: appendInterface,
    remove: removeInterface
  } = useFieldArray({
    control,
    name: 'interfaces'
  });

  const handleMenuClick: MenuProps['onClick'] = (e) => {
    switch (Number(e.key)) {
      case 1:
        appendInterface({
          type: e.key,
          ip: '127.0.0.1',
          port: '10050',
          useip: '1'
        });
        break;
      case 2:
        appendInterface({
          type: e.key,
          ip: '127.0.0.1',
          port: '161',
          useip: '1',
          details: { version: '1', community: '{$SNMP_COMMUNITY}', securitylevel: '0', bulk: true }
        });
        break;
      case 3:
        appendInterface({
          type: e.key,
          ip: '127.0.0.1',
          port: '12345',
          useip: '1'
        });
        break;
      case 4:
        appendInterface({
          type: e.key,
          ip: '127.0.0.1',
          port: '623',
          useip: '1'
        });
        break;
    }
  };

  const INTERFACE_TYPES: MenuProps['items'] = [
    {
      label: t('Agent'),
      key: '1'
    },
    {
      label: 'SNMP',
      key: '2'
    },
    {
      label: 'IPMI',
      key: '3'
    },
    {
      label: 'JMX',
      key: '4'
    }
  ];

  const menuProps = {
    items: INTERFACE_TYPES,
    onClick: handleMenuClick
  };

  const handleMainChange = (e: any, item: any, index: number) => {
    interfaces.forEach((t, i) => {
      if (Number(t.type) === Number(item.type)) {
        setValue(`interfaces.${i}.main`, i === index ? 1 : 0);
      }
    });
  };

  const SNMP_VERSIONS = [
    {
      label: 'SNMPv1',
      value: '1'
    },
    {
      label: 'SNMPv2c',
      value: '2'
    },
    {
      label: 'SNMPv3',
      value: '3'
    }
  ];

  const SECURITY_LEVELS = [
    {
      label: 'noAuthNoPriv',
      value: '0'
    },
    {
      label: 'authNoPriv',
      value: '1'
    },
    {
      label: 'authPriv',
      value: '2'
    }
  ];

  const name = watch('host');

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Host name')}
                {...getValidationStatus(errors, 'host')}
                required={true}>
                <Controller
                  name="host"
                  control={control}
                  render={({ field }) => (
                    <CustomInput {...field} disabled={readOnly} placeholder={t('Host name')} />
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Visible name')}
                {...getValidationStatus(errors, 'name')}
                required={false}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <CustomInput {...field} disabled={readOnly} placeholder={name} />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={6}>
          <Form.Item
            label={t('Templates')}
            {...getValidationStatus(errors, 'templates')}
            required={false}>
            <Controller
              name="templates"
              control={control}
              render={({ field }) => (
                <CustomSelectWithFilter
                  {...field}
                  options={templatesOptions}
                  label={t('Templates')}
                  mode="multiple"
                  filter={{
                    filterName: t('Host groups'),
                    filterOptions: hostGroupsOptions || [],
                    filterDataName: 'groups',
                    filterValueName: 'groupid',
                    multiple: false
                  }}
                />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Host groups')}
            {...getValidationStatus(errors, 'groups')}
            required={true}>
            <Controller
              name="groups"
              control={control}
              render={({ field }) => (
                <CustomSelectWithCheckModal
                  {...field}
                  options={hostGroupsOptions}
                  mode="multiple"
                />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={24}>
          <Form.Item
            label={t('Interfaces')}
            {...getValidationStatus(errors, 'interfaces')}
            required={false}>
            <Flex vertical gap={'large'}>
              <>
                {isEmpty(interfaces) ? (
                  <>{t('No interfaces are defined.')}</>
                ) : (
                  <Flex gap={'middle'} vertical>
                    {!isEmpty(interfaces.filter((i: any) => i.type == 1)) && (
                      <CardForForm>
                        <Flex vertical gap={'small'}>
                          {interfaces.map((item: any, index) => {
                            if (item.type == 1) {
                              return (
                                <Row gutter={[20, 20]} key={index}>
                                  <Col span={2}>
                                    <Form.Item
                                      label={t('Type')}
                                      {...getValidationStatusForArray(
                                        errors,
                                        'interfaces',
                                        index,
                                        'type'
                                      )}
                                      required={false}>
                                      {get(
                                        INTERFACE_TYPES.find((i) => i?.key == item?.type),
                                        'label',
                                        ''
                                      )}
                                    </Form.Item>
                                  </Col>
                                  <Col span={20}>
                                    <Row gutter={[20, 20]}>
                                      <Col span={21}>
                                        <Row gutter={[20, 20]}>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('IP address')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'ip'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.ip`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('DNS name')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'dns'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.dns`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('Port')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'port'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.port`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={3}>
                                            <Form.Item
                                              label={t('Connect to')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'useip'
                                              )}>
                                              <Controller
                                                name={`interfaces.${index}.useip`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomRadioButtons
                                                    {...field}
                                                    options={[
                                                      {
                                                        label: t('IP'),
                                                        value: '1'
                                                      },
                                                      {
                                                        label: t('DNS'),
                                                        value: '0'
                                                      }
                                                    ]}
                                                  />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                        </Row>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item
                                          label={t('Default')}
                                          {...getValidationStatusForArray(
                                            errors,
                                            'interfaces',
                                            index,
                                            'main'
                                          )}
                                          required={false}>
                                          <Controller
                                            name={`interfaces.${index}.main`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadio
                                                {...field}
                                                checked={getValues(`interfaces.${index}.main`) == 1}
                                                onChange={(e) => handleMainChange(e, item, index)}
                                              />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                    </Row>
                                  </Col>
                                  <Col span={2}>
                                    <CustomButton
                                      danger
                                      size="small"
                                      onClick={() => removeInterface(index)}>
                                      {t('Remove')}
                                    </CustomButton>
                                  </Col>
                                </Row>
                              );
                            }
                          })}
                        </Flex>
                      </CardForForm>
                    )}
                    {!isEmpty(interfaces.filter((i: any) => i.type == 2)) && (
                      <CardForForm>
                        <Flex vertical gap={'large'}>
                          {interfaces.map((item: any, index) => {
                            if (item.type == 2) {
                              return (
                                <Row gutter={[20, 20]} key={index}>
                                  <Col span={2}>
                                    <Form.Item
                                      label={t('Type')}
                                      {...getValidationStatusForArray(
                                        errors,
                                        'interfaces',
                                        index,
                                        'type'
                                      )}
                                      required={false}>
                                      {get(
                                        INTERFACE_TYPES.find((i) => i?.key == item?.type),
                                        'label',
                                        ''
                                      )}
                                    </Form.Item>
                                  </Col>
                                  <Col span={20}>
                                    <Row gutter={[20, 20]}>
                                      <Col span={21}>
                                        <Row gutter={[20, 20]}>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('IP address')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'ip'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.ip`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('DNS name')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'dns'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.dns`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('Port')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'port'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.port`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={3}>
                                            <Form.Item
                                              label={t('Connect to')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'useip'
                                              )}>
                                              <Controller
                                                name={`interfaces.${index}.useip`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomRadioButtons
                                                    {...field}
                                                    options={[
                                                      {
                                                        label: t('IP'),
                                                        value: '1'
                                                      },
                                                      {
                                                        label: t('DNS'),
                                                        value: '0'
                                                      }
                                                    ]}
                                                  />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                        </Row>
                                        <Row style={{ marginTop: '20px' }} gutter={[20, 20]}>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('SNMP version')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'details.version'
                                              )}>
                                              <Controller
                                                name={`interfaces.${index}.details.version`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomSelect
                                                    {...field}
                                                    options={SNMP_VERSIONS}
                                                    showSearch={false}
                                                  />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                          {(watch(`interfaces.${index}.details.version`) == 1 ||
                                            watch(`interfaces.${index}.details.version`) == 2) && (
                                            <>
                                              <Col span={7}>
                                                <Form.Item
                                                  label={t('SNMP community')}
                                                  {...getValidationStatusForArray(
                                                    errors,
                                                    'interfaces',
                                                    index,
                                                    'details.community'
                                                  )}
                                                  required={true}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.community`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomInput {...field} />
                                                    )}
                                                  />
                                                </Form.Item>
                                              </Col>
                                            </>
                                          )}
                                          {watch(`interfaces.${index}.details.version`) == 3 && (
                                            <>
                                              <Col span={7}>
                                                <Form.Item
                                                  label={t('Context name')}
                                                  {...getValidationStatusForArray(
                                                    errors,
                                                    'interfaces',
                                                    index,
                                                    'details.contextname'
                                                  )}
                                                  required={false}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.contextname`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomInput {...field} />
                                                    )}
                                                  />
                                                </Form.Item>
                                              </Col>
                                              <Col span={7}>
                                                <Form.Item
                                                  label={t('Security name')}
                                                  {...getValidationStatusForArray(
                                                    errors,
                                                    'interfaces',
                                                    index,
                                                    'details.securityname'
                                                  )}
                                                  required={false}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.securityname`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomInput {...field} />
                                                    )}
                                                  />
                                                </Form.Item>
                                              </Col>
                                              <Col span={7}>
                                                <Form.Item
                                                  label={t('Security level')}
                                                  {...getValidationStatusForArray(
                                                    errors,
                                                    'interfaces',
                                                    index,
                                                    'details.securitylevel'
                                                  )}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.securitylevel`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomSelect
                                                        {...field}
                                                        options={SECURITY_LEVELS}
                                                        showSearch={false}
                                                      />
                                                    )}
                                                  />
                                                </Form.Item>
                                              </Col>

                                              {watch(`interfaces.${index}.details.securitylevel`) ==
                                                1 && (
                                                <>
                                                  <Col span={7}>
                                                    <Form.Item
                                                      label={t('Authentication protocol', {
                                                        ns: 'monitoring'
                                                      })}
                                                      {...getValidationStatusForArray(
                                                        errors,
                                                        'interfaces',
                                                        index,
                                                        'details.authprotocol'
                                                      )}>
                                                      <Controller
                                                        name={`interfaces.${index}.details.authprotocol`}
                                                        control={control}
                                                        render={({ field }) => (
                                                          <CustomSelect
                                                            {...field}
                                                            options={[
                                                              { label: 'MD5', value: '0' },
                                                              { label: 'SHA1', value: '1' },
                                                              { label: 'SHA224', value: '2' },
                                                              { label: 'SHA256', value: '3' },
                                                              { label: 'SHA384', value: '4' },
                                                              { label: 'SHA512', value: '5' }
                                                            ]}
                                                            showSearch={false}
                                                          />
                                                        )}
                                                      />
                                                    </Form.Item>
                                                  </Col>
                                                  <Col span={7}>
                                                    <Form.Item
                                                      label={t('Authentication passphrase', {
                                                        ns: 'monitoring'
                                                      })}
                                                      {...getValidationStatusForArray(
                                                        errors,
                                                        'interfaces',
                                                        index,
                                                        'details.authpassphrase'
                                                      )}
                                                      required={false}>
                                                      <Controller
                                                        name={`interfaces.${index}.details.authpassphrase`}
                                                        control={control}
                                                        render={({ field }) => (
                                                          <CustomInput {...field} />
                                                        )}
                                                      />
                                                    </Form.Item>
                                                  </Col>
                                                </>
                                              )}
                                              {watch(`interfaces.${index}.details.securitylevel`) ==
                                                2 && (
                                                <>
                                                  <Col span={7}>
                                                    <Form.Item
                                                      label={t('Authentication protocol', {
                                                        ns: 'monitoring'
                                                      })}
                                                      {...getValidationStatusForArray(
                                                        errors,
                                                        'interfaces',
                                                        index,
                                                        'details.authprotocol'
                                                      )}>
                                                      <Controller
                                                        name={`interfaces.${index}.details.authprotocol`}
                                                        control={control}
                                                        render={({ field }) => (
                                                          <CustomSelect
                                                            {...field}
                                                            options={[
                                                              { label: 'MD5', value: '0' },
                                                              { label: 'SHA1', value: '1' },
                                                              { label: 'SHA224', value: '2' },
                                                              { label: 'SHA256', value: '3' },
                                                              { label: 'SHA384', value: '4' },
                                                              { label: 'SHA512', value: '5' }
                                                            ]}
                                                            showSearch={false}
                                                          />
                                                        )}
                                                      />
                                                    </Form.Item>
                                                  </Col>
                                                  <Col span={7}>
                                                    <Form.Item
                                                      label={t('Authentication passphrase', {
                                                        ns: 'monitoring'
                                                      })}
                                                      {...getValidationStatusForArray(
                                                        errors,
                                                        'interfaces',
                                                        index,
                                                        'details.authpassphrase'
                                                      )}
                                                      required={false}>
                                                      <Controller
                                                        name={`interfaces.${index}.details.authpassphrase`}
                                                        control={control}
                                                        render={({ field }) => (
                                                          <CustomInput {...field} />
                                                        )}
                                                      />
                                                    </Form.Item>
                                                  </Col>
                                                  <Col span={7}>
                                                    <Form.Item
                                                      label={t('Privacy protocol', {
                                                        ns: 'monitoring'
                                                      })}
                                                      {...getValidationStatusForArray(
                                                        errors,
                                                        'interfaces',
                                                        index,
                                                        'details.privprotocol'
                                                      )}>
                                                      <Controller
                                                        name={`interfaces.${index}.details.privprotocol`}
                                                        control={control}
                                                        render={({ field }) => (
                                                          <CustomSelect
                                                            {...field}
                                                            options={[
                                                              { label: 'DES', value: '0' },
                                                              { label: 'AES128', value: '1' },
                                                              { label: 'AES192', value: '2' },
                                                              { label: 'AES256', value: '3' },
                                                              { label: 'AES192C', value: '4' },
                                                              { label: 'AES256C', value: '5' }
                                                            ]}
                                                            showSearch={false}
                                                          />
                                                        )}
                                                      />
                                                    </Form.Item>
                                                  </Col>
                                                  <Col span={7}>
                                                    <Form.Item
                                                      label={t('Privacy passphrase', {
                                                        ns: 'monitoring'
                                                      })}
                                                      {...getValidationStatusForArray(
                                                        errors,
                                                        'interfaces',
                                                        index,
                                                        'details.privpassphrase'
                                                      )}
                                                      required={false}>
                                                      <Controller
                                                        name={`interfaces.${index}.details.privpassphrase`}
                                                        control={control}
                                                        render={({ field }) => (
                                                          <CustomInput {...field} />
                                                        )}
                                                      />
                                                    </Form.Item>
                                                  </Col>
                                                </>
                                              )}
                                            </>
                                          )}
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('Use bulk requests')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'details.bulk'
                                              )}>
                                              <Controller
                                                name={`interfaces.${index}.details.bulk`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomSwitch {...field} disabled={readOnly} />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                        </Row>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item
                                          label={t('Default')}
                                          {...getValidationStatusForArray(
                                            errors,
                                            'interfaces',
                                            index,
                                            'main'
                                          )}
                                          required={false}>
                                          <Controller
                                            name={`interfaces.${index}.main`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadio
                                                {...field}
                                                checked={getValues(`interfaces.${index}.main`) == 1}
                                                onChange={(e) => handleMainChange(e, item, index)}
                                              />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                    </Row>
                                  </Col>
                                  <Col span={2}>
                                    <CustomButton
                                      danger
                                      size="small"
                                      onClick={() => removeInterface(index)}>
                                      {t('Remove')}
                                    </CustomButton>
                                  </Col>
                                </Row>
                              );
                            }
                          })}
                        </Flex>
                      </CardForForm>
                    )}
                    {!isEmpty(interfaces.filter((i: any) => i.type == 3)) && (
                      <CardForForm>
                        <Flex vertical gap={'small'}>
                          {interfaces.map((item: any, index) => {
                            if (item.type == 3) {
                              return (
                                <Row gutter={[20, 20]} key={index}>
                                  <Col span={2}>
                                    <Form.Item
                                      label={t('Type')}
                                      {...getValidationStatusForArray(
                                        errors,
                                        'interfaces',
                                        index,
                                        'type'
                                      )}
                                      required={false}>
                                      {get(
                                        INTERFACE_TYPES.find((i) => i?.key == item?.type),
                                        'label',
                                        ''
                                      )}
                                    </Form.Item>
                                  </Col>
                                  <Col span={20}>
                                    <Row gutter={[20, 20]}>
                                      <Col span={21}>
                                        <Row gutter={[20, 20]}>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('IP address')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'ip'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.ip`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('DNS name')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'dns'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.dns`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('Port')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'port'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.port`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={3}>
                                            <Form.Item
                                              label={t('Connect to')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'useip'
                                              )}>
                                              <Controller
                                                name={`interfaces.${index}.useip`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomRadioButtons
                                                    {...field}
                                                    options={[
                                                      {
                                                        label: t('IP'),
                                                        value: '1'
                                                      },
                                                      {
                                                        label: t('DNS'),
                                                        value: '0'
                                                      }
                                                    ]}
                                                  />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                        </Row>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item
                                          label={t('Default')}
                                          {...getValidationStatusForArray(
                                            errors,
                                            'interfaces',
                                            index,
                                            'main'
                                          )}
                                          required={false}>
                                          <Controller
                                            name={`interfaces.${index}.main`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadio
                                                {...field}
                                                checked={getValues(`interfaces.${index}.main`) == 1}
                                                onChange={(e) => handleMainChange(e, item, index)}
                                              />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                    </Row>
                                  </Col>
                                  <Col span={2}>
                                    <CustomButton
                                      danger
                                      size="small"
                                      onClick={() => removeInterface(index)}>
                                      {t('Remove')}
                                    </CustomButton>
                                  </Col>
                                </Row>
                              );
                            }
                          })}
                        </Flex>
                      </CardForForm>
                    )}
                    {!isEmpty(interfaces.filter((i: any) => i.type == 4)) && (
                      <CardForForm>
                        <Flex vertical gap={'small'}>
                          {interfaces.map((item: any, index) => {
                            if (item.type == 4) {
                              return (
                                <Row gutter={[20, 20]} key={index}>
                                  <Col span={2}>
                                    <Form.Item
                                      label={t('Type')}
                                      {...getValidationStatusForArray(
                                        errors,
                                        'interfaces',
                                        index,
                                        'type'
                                      )}
                                      required={false}>
                                      {get(
                                        INTERFACE_TYPES.find((i) => i?.key == item?.type),
                                        'label',
                                        ''
                                      )}
                                    </Form.Item>
                                  </Col>
                                  <Col span={20}>
                                    <Row gutter={[20, 20]}>
                                      <Col span={21}>
                                        <Row gutter={[20, 20]}>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('IP address')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'ip'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.ip`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('DNS name')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'dns'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.dns`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('Port')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'port'
                                              )}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.port`}
                                                control={control}
                                                render={({ field }) => <CustomInput {...field} />}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={3}>
                                            <Form.Item
                                              label={t('Connect to')}
                                              {...getValidationStatusForArray(
                                                errors,
                                                'interfaces',
                                                index,
                                                'useip'
                                              )}>
                                              <Controller
                                                name={`interfaces.${index}.useip`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomRadioButtons
                                                    {...field}
                                                    options={[
                                                      {
                                                        label: t('IP'),
                                                        value: '1'
                                                      },
                                                      {
                                                        label: t('DNS'),
                                                        value: '0'
                                                      }
                                                    ]}
                                                  />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                        </Row>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item
                                          label={t('Default')}
                                          {...getValidationStatusForArray(
                                            errors,
                                            'interfaces',
                                            index,
                                            'main'
                                          )}
                                          required={false}>
                                          <Controller
                                            name={`interfaces.${index}.main`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadio
                                                {...field}
                                                checked={getValues(`interfaces.${index}.main`) == 1}
                                                onChange={(e) => handleMainChange(e, item, index)}
                                              />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                    </Row>
                                  </Col>
                                  <Col span={2}>
                                    <CustomButton
                                      danger
                                      size="small"
                                      onClick={() => removeInterface(index)}>
                                      {t('Remove')}
                                    </CustomButton>
                                  </Col>
                                </Row>
                              );
                            }
                          })}
                        </Flex>
                      </CardForForm>
                    )}
                  </Flex>
                )}
              </>
              <div>
                <Dropdown menu={menuProps} trigger={['click']}>
                  <CustomButton type="primary" size="small">
                    {t('Add')}
                  </CustomButton>
                </Dropdown>
              </div>
            </Flex>
          </Form.Item>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Description')}
                {...getValidationStatus(errors, 'description')}
                required={false}>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Monitored by proxy')}
                {...getValidationStatus(errors, 'proxy_hostid')}
                required={false}>
                <Controller
                  name="proxy_hostid"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={[{ label: t('No proxy'), value: '0' }, ...(proxyOptions ?? [])]}
                      showSearch={false}
                      disabled={readOnly}
                    />
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Enabled namp scan')}
                {...getValidationStatus(errors, 'enable_nmap_scan')}
                required={false}>
                <Controller
                  name="enable_nmap_scan"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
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

export default HostForm;
