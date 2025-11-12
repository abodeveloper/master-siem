import { Card, Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomScriptInput from 'components/form-elements/custom-script-input/CustomScriptInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import useOptions from 'hooks/api/useOptions';
import React, { useMemo } from 'react';
import { Controller, useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const ItemForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();
  const { hostid } = useParams();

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
    params: { hostids: hostid },
    options: { label: 'name', value: 'itemid' }
  });

  const { data: InterfacesData } = useOptions({
    method: 'hostinterface.get',
    params: { hostids: hostid }
  });

  const typeMap: Record<number, string> = {
    1: t('Agent'),
    2: t('SNMP'),
    3: t('IPMI'),
    4: t('JMX')
  };

  // watch'dan hozirgi item.type ni olish
  const itemType = watch('type');

  const options = useMemo(() => {
    if (!InterfacesData) return [];

    // Har bir item.type uchun ruxsat berilgan interface turlari
    const allowedInterfaces: Record<string, string[]> = {
      '0': ['1'], // Zabbix agent → faqat Agent
      '3': ['1', '2', '3', '4'], // Simple check → hammasi
      '20': ['2'], // SNMP agent → faqat SNMP
      '17': ['2'], // SNMP trap → faqat SNMP
      '10': ['1', '2', '3', '4'], // External check → hammasi
      '12': ['3'], // IPMI agent → faqat IPMI
      '13': ['1', '2', '3', '4'], // SSH agent → hammasi
      '14': ['1', '2', '3', '4'], // Telnet agent → hammasi
      '16': ['4'] // JMX agent → faqat JMX
    };

    const allowed = allowedInterfaces[itemType] || [];

    const grouped: Record<string, any[]> = {};

    InterfacesData.forEach((item: any) => {
      const typeName = typeMap[item.type] || 'Unknown';
      if (!grouped[typeName]) grouped[typeName] = [];

      grouped[typeName].push({
        label: (
          <span>
            {item.ip}
            {item.port ? `:${item.port}` : ''}
          </span>
        ),
        value: item.interfaceid,
        disabled: allowed.length === 0 || !allowed.includes(item.type)
      });
    });

    return Object.entries(grouped).map(([type, opts]) => ({
      label: <span>{t(type)}</span>,
      title: t(type),
      options: opts
    }));
  }, [InterfacesData, itemType, t]);


  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item label={t('Name')} {...getValidationStatus(errors, 'name')} required={true}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label={t('Type')} {...getValidationStatus(errors, 'type')} required={true}>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={[
                        { label: t('SIEM agent'), value: '0' },
                        { label: t('SIEM agent (active)'), value: '7' },
                        { label: t('Simple check'), value: '3' },
                        { label: t('SNMP agent'), value: '20' },
                        { label: t('SNMP trap'), value: '17' },
                        { label: t('SIEM internal'), value: '5' },
                        { label: t('SIEM trapper'), value: '2' },
                        { label: t('External check'), value: '10' },
                        { label: t('Database monitor'), value: '11' },
                        { label: t('HTTP agent'), value: '19' },
                        { label: t('IPMI agent'), value: '12' },
                        { label: t('SSH agent'), value: '13' },
                        { label: t('Telnet agent'), value: '14' },
                        { label: t('JMX agent'), value: '16' },
                        { label: t('Calculated'), value: '15' },
                        { label: t('Script'), value: '21' },
                        { label: t('Dependent item'), value: '18' },
                        { label: t('Web item'), value: '9' }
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
              <Form.Item label={t('Key')} {...getValidationStatus(errors, 'key_')} required={true}>
                <Controller
                  name="key_"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Select key')}
                {...getValidationStatus(errors, 'key_')}
                required={false}>
                <Controller
                  name="key_"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={keysOptions}
                      disabled={
                        watch('type') === '20' ||
                        watch('type') === '2' ||
                        watch('type') === '10' ||
                        watch('type') === '19' ||
                        watch('type') === '13' ||
                        watch('type') === '14' ||
                        watch('type') === '15' ||
                        watch('type') === '21'
                      }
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
                label={t('Type of information')}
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

            {(watch('type') === '0' ||
              watch('type') === '3' ||
              watch('type') === '20' ||
              watch('type') === '12' ||
              watch('type') === '13' ||
              watch('type') === '14' ||
              watch('type') === '16') && (
              <Col span={6}>
                <Form.Item
                  label={t('Host interface')}
                  {...getValidationStatus(errors, 'interfaceid')}
                  required={true}>
                  <Controller
                    name="interfaceid"
                    control={control}
                    render={({ field }) => <CustomSelect {...field} options={options} />}
                  />
                </Form.Item>
              </Col>
            )}
          </Row>
        </Col>

        {watch('type') === '3' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Username')}
                    {...getValidationStatus(errors, 'username')}
                    required={false}>
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Password')}
                    {...getValidationStatus(errors, 'password')}
                    required={false}>
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '20' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('SNMP OID')}
                    {...getValidationStatus(errors, 'snmp_oid')}
                    required={true}>
                    <Controller
                      name="snmp_oid"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '11' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Username')}
                    {...getValidationStatus(errors, 'username')}
                    required={false}>
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Password')}
                    {...getValidationStatus(errors, 'password')}
                    required={false}>
                    <Controller
                      name="password"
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
                    label={t('SQL query')}
                    {...getValidationStatus(errors, 'params')}
                    required={true}>
                    <Controller
                      name="params"
                      control={control}
                      render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '19' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('URL')}
                    {...getValidationStatus(errors, 'url')}
                    required={true}>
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
                <Col span={12}>
                  <Card>
                    <Form.Item label={t('Query fields')} required={false}>
                      <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                        <Row gutter={[20, 20]}>
                          <Col span={10}>{t('Name')}</Col>
                          <Col span={10}>{t('Value')}</Col>
                          <Col span={4}>{t('Action')}</Col>
                        </Row>
                        <Row gutter={[20, 20]}>
                          {queryFields.map((item, index) => {
                            return (
                              <React.Fragment key={`${JSON.stringify(item)}`}>
                                <Col span={10}>
                                  <Form.Item
                                    {...getValidationStatusForArray(
                                      errors,
                                      'query_fields',
                                      index,
                                      'name'
                                    )}
                                    required={true}>
                                    <Controller
                                      name={`query_fields.${index}.name`}
                                      control={control}
                                      render={({ field }) => (
                                        <CustomInput {...field} disabled={readOnly} />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={10}>
                                  <Form.Item
                                    {...getValidationStatusForArray(
                                      errors,
                                      'query_fields',
                                      index,
                                      'value'
                                    )}
                                    required={true}>
                                    <Controller
                                      name={`query_fields.${index}.value`}
                                      control={control}
                                      render={({ field }) => (
                                        <CustomInput {...field} disabled={readOnly} />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>

                                <Col span={4}>
                                  <Flex align="center" style={{ height: '100%' }}>
                                    <CustomButton
                                      danger
                                      size="small"
                                      onClick={() => removeQuery(index)}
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
                              onClick={() => appendQuery({ name: '', value: '' })}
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

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Request type')}
                    {...getValidationStatus(errors, 'request_method')}
                    required={false}>
                    <Controller
                      name="request_method"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          options={[
                            { label: 'GET', value: '0' },
                            { label: 'POST', value: '1' },
                            { label: 'PUT', value: '2' },
                            { label: 'HEAD', value: '3' }
                          ]}
                          disabled={readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Timeout')}
                    {...getValidationStatus(errors, 'timeout')}
                    required={true}>
                    <Controller
                      name="timeout"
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
                    label={t('Request body type')}
                    {...getValidationStatus(errors, 'post_type')}
                    required={false}>
                    <Controller
                      name="post_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            { label: t('Raw data'), value: '0' },
                            { label: t('JSON data'), value: '2' },
                            { label: t('XML data'), value: '3' }
                          ]}
                          disabled={readOnly}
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
                    label={t('Request body')}
                    {...getValidationStatus(errors, 'posts')}
                    required={false}>
                    <Controller
                      name="posts"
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
                  <Card>
                    <Form.Item label={t('Headers')} required={false}>
                      <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                        <Row gutter={[20, 20]}>
                          <Col span={10}>{t('Name')}</Col>
                          <Col span={10}>{t('Value')}</Col>
                          <Col span={4}>{t('Action')}</Col>
                        </Row>
                        <Row gutter={[20, 20]}>
                          {headerFields.map((item, index) => {
                            return (
                              <React.Fragment key={`${JSON.stringify(item)}`}>
                                <Col span={10}>
                                  <Form.Item
                                    {...getValidationStatusForArray(
                                      errors,
                                      'headers',
                                      index,
                                      'name'
                                    )}
                                    required={true}>
                                    <Controller
                                      name={`headers.${index}.name`}
                                      control={control}
                                      render={({ field }) => (
                                        <CustomInput {...field} disabled={readOnly} />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={10}>
                                  <Form.Item
                                    {...getValidationStatusForArray(
                                      errors,
                                      'headers',
                                      index,
                                      'value'
                                    )}
                                    required={true}>
                                    <Controller
                                      name={`headers.${index}.value`}
                                      control={control}
                                      render={({ field }) => (
                                        <CustomInput {...field} disabled={readOnly} />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>

                                <Col span={4}>
                                  <Flex align="center" style={{ height: '100%' }}>
                                    <CustomButton
                                      danger
                                      size="small"
                                      onClick={() => removeHeader(index)}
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
                              onClick={() => appendHeader({ name: '', value: '' })}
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

            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Required status codes')}
                    {...getValidationStatus(errors, 'status_codes')}
                    required={false}>
                    <Controller
                      name="status_codes"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Follow redirects')}
                    {...getValidationStatus(errors, 'follow_redirects')}
                    required={false}>
                    <Controller
                      name="follow_redirects"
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
                    label={t('Retrive mode')}
                    {...getValidationStatus(errors, 'retrieve_mode')}
                    required={false}>
                    <Controller
                      name="retrieve_mode"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            { label: t('Body'), value: '0' },
                            { label: t('Headers'), value: '1' },
                            { label: t('Body and headers'), value: '2' }
                          ]}
                          disabled={readOnly || watch('request_method') == '3'}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Convert to JSON')}
                    {...getValidationStatus(errors, 'output_format')}
                    required={false}>
                    <Controller
                      name="output_format"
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
                    label={t('HTTP proxy')}
                    {...getValidationStatus(errors, 'http_proxy')}
                    required={false}>
                    <Controller
                      name="http_proxy"
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          placeholder={'[protocol://][user[:password]@]proxy.example.com[:port]'}
                          disabled={readOnly}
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
                    label={t('HTTP authentication')}
                    {...getValidationStatus(errors, 'authtype')}
                    required={false}>
                    <Controller
                      name="authtype"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          options={[
                            { label: t('None'), value: '0' },
                            { label: t('Basic'), value: '1' },
                            { label: t('NTLM'), value: '2' },
                            { label: t('Kerberos'), value: '3' },
                            { label: t('Digest'), value: '4' }
                          ]}
                          disabled={readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>

            {watch('authtype') != '0' && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={6}>
                      <Form.Item
                        label={t('Username')}
                        {...getValidationStatus(errors, 'username')}
                        required={false}>
                        <Controller
                          name="username"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        label={t('Password')}
                        {...getValidationStatus(errors, 'password')}
                        required={false}>
                        <Controller
                          name="password"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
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
                    label={t('SSL verify peer')}
                    {...getValidationStatus(errors, 'verify_peer')}
                    required={false}>
                    <Controller
                      name="verify_peer"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('SSL verify host')}
                    {...getValidationStatus(errors, 'verify_host')}
                    required={false}>
                    <Controller
                      name="verify_host"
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
                    label={t('SSL certificate file')}
                    {...getValidationStatus(errors, 'ssl_cert_file')}
                    required={false}>
                    <Controller
                      name="ssl_cert_file"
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
                    label={t('SSL key file')}
                    {...getValidationStatus(errors, 'ssl_key_file')}
                    required={false}>
                    <Controller
                      name="ssl_key_file"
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
                    label={t('SSL key password')}
                    {...getValidationStatus(errors, 'ssl_key_password')}
                    required={false}>
                    <Controller
                      name="ssl_key_password"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '12' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('IPMI sensor')}
                    {...getValidationStatus(errors, 'ipmi_sensor')}
                    required={false}>
                    <Controller
                      name="ipmi_sensor"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '13' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Authentication method')}
                    {...getValidationStatus(errors, 'authtype')}
                    required={false}>
                    <Controller
                      name="authtype"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          options={[
                            { label: t('Password'), value: '0' },
                            { label: t('Public key'), value: '1' }
                          ]}
                          disabled={readOnly}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            {watch('authtype') === '1' && (
              <>
                <Col span={24}>
                  <Row gutter={[20, 20]}>
                    <Col span={6}>
                      <Form.Item
                        label={t('Public key file')}
                        {...getValidationStatus(errors, 'publickey')}
                        required={true}>
                        <Controller
                          name="publickey"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item
                        label={t('Private key file')}
                        {...getValidationStatus(errors, 'privatekey')}
                        required={true}>
                        <Controller
                          name="privatekey"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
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
                    label={t('Username')}
                    {...getValidationStatus(errors, 'username')}
                    required={true}>
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Password')}
                    {...getValidationStatus(errors, 'password')}
                    required={false}>
                    <Controller
                      name="password"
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
                    label={t('Executed script')}
                    {...getValidationStatus(errors, 'params')}
                    required={true}>
                    <Controller
                      name="params"
                      control={control}
                      render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '14' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Username')}
                    {...getValidationStatus(errors, 'username')}
                    required={true}>
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Password')}
                    {...getValidationStatus(errors, 'password')}
                    required={false}>
                    <Controller
                      name="password"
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
                    label={t('Executed script')}
                    {...getValidationStatus(errors, 'params')}
                    required={true}>
                    <Controller
                      name="params"
                      control={control}
                      render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '16' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('JMX endpoint')}
                    {...getValidationStatus(errors, 'jmx_endpoint')}
                    required={true}>
                    <Controller
                      name="jmx_endpoint"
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
                    label={t('Username')}
                    {...getValidationStatus(errors, 'username')}
                    required={false}>
                    <Controller
                      name="username"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
                <Col span={6}>
                  <Form.Item
                    label={t('Password')}
                    {...getValidationStatus(errors, 'password')}
                    required={false}>
                    <Controller
                      name="password"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '15' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Formula')}
                    {...getValidationStatus(errors, 'params')}
                    required={true}>
                    <Controller
                      name="params"
                      control={control}
                      render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '21' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Card>
                    <Form.Item label={t('Parameters')} required={false}>
                      <Flex vertical gap={'large'} style={{ marginTop: '15px' }}>
                        <Row gutter={[20, 20]}>
                          <Col span={10}>{t('Name')}</Col>
                          <Col span={10}>{t('Value')}</Col>
                          <Col span={4}>{t('Action')}</Col>
                        </Row>
                        <Row gutter={[20, 20]}>
                          {parameterFields.map((item, index) => {
                            return (
                              <React.Fragment key={`${JSON.stringify(item)}`}>
                                <Col span={10}>
                                  <Form.Item
                                    {...getValidationStatusForArray(
                                      errors,
                                      'parameters',
                                      index,
                                      'name'
                                    )}
                                    required={true}>
                                    <Controller
                                      name={`parameters.${index}.name`}
                                      control={control}
                                      render={({ field }) => (
                                        <CustomInput {...field} disabled={readOnly} />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>
                                <Col span={10}>
                                  <Form.Item
                                    {...getValidationStatusForArray(
                                      errors,
                                      'parameters',
                                      index,
                                      'value'
                                    )}
                                    required={true}>
                                    <Controller
                                      name={`parameters.${index}.value`}
                                      control={control}
                                      render={({ field }) => (
                                        <CustomInput {...field} disabled={readOnly} />
                                      )}
                                    />
                                  </Form.Item>
                                </Col>

                                <Col span={4}>
                                  <Flex align="center" style={{ height: '100%' }}>
                                    <CustomButton
                                      danger
                                      size="small"
                                      onClick={() => removeParameter(index)}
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
                              onClick={() => appendParameter({ name: '', value: '' })}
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
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Script')}
                    {...getValidationStatus(errors, 'params')}
                    required={true}>
                    <Controller
                      name="params"
                      control={control}
                      render={({ field }) => <CustomScriptInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Timeout')}
                    {...getValidationStatus(errors, 'timeout')}
                    required={true}>
                    <Controller
                      name="timeout"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '18' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Master item')}
                    {...getValidationStatus(errors, 'master_itemid')}
                    required={true}>
                    <Controller
                      name="master_itemid"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect {...field} options={itemOptions} disabled={readOnly} />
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
            {(watch('value_type') === '3' || watch('value_type') === '0') && (
              <Col span={6}>
                <Form.Item
                  label={t('Units')}
                  {...getValidationStatus(errors, 'units')}
                  required={false}>
                  <Controller
                    name="units"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            )}

            {watch('type') !== '18' && watch('type') !== '17' && watch('type') !== '2' && (
              <Col span={6}>
                <Form.Item
                  label={t('Update interal')}
                  {...getValidationStatus(errors, 'delay')}
                  required={true}>
                  <Controller
                    name="delay"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            )}
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('History storage period')}
                {...getValidationStatus(errors, 'history')}
                required={true}>
                <Flex align="center" justify="center" gap={'middle'}>
                  <div style={{ width: '45%' }}>
                    <Controller
                      name="history_type"
                      control={control}
                      render={({ field }) => (
                        <CustomRadioButtons
                          {...field}
                          options={[
                            {
                              label: t('Do not keep history'),
                              value: '0'
                            },
                            {
                              label: t('Storage period'),
                              value: '1'
                            }
                          ]}
                        />
                      )}
                    />
                  </div>

                  <div style={{ width: '55%' }}>
                    {watch('history_type') == '1' && (
                      <Controller
                        name="history"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    )}
                  </div>
                </Flex>
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {(watch('value_type') === '3' || watch('value_type') === '0') && (
          <Col span={24}>
            <Row gutter={[20, 20]}>
              <Col span={12}>
                <Form.Item
                  label={t('Trend storage period')}
                  {...getValidationStatus(errors, 'trends')}
                  required={true}>
                  <Flex align="center" justify="center" gap={'middle'}>
                    <div style={{ width: '45%' }}>
                      <Controller
                        name="trends_type"
                        control={control}
                        render={({ field }) => (
                          <CustomRadioButtons
                            {...field}
                            options={[
                              {
                                label: t('Do not keep trends'),
                                value: '0'
                              },
                              {
                                label: t('Storage period'),
                                value: '1'
                              }
                            ]}
                          />
                        )}
                      />
                    </div>

                    <div style={{ width: '55%' }}>
                      {watch('trends_type') == '1' && (
                        <Controller
                          name="trends"
                          control={control}
                          render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                        />
                      )}
                    </div>
                  </Flex>
                </Form.Item>
              </Col>
            </Row>
          </Col>
        )}

        {watch('type') === '2' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={12}>
                  <Form.Item
                    label={t('Allow hosts')}
                    {...getValidationStatus(errors, 'trapper_hosts')}
                    required={false}>
                    <Controller
                      name="trapper_hosts"
                      control={control}
                      render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
          </>
        )}

        {watch('type') === '19' && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Enable trapping')}
                    {...getValidationStatus(errors, 'allow_traps')}
                    required={false}>
                    <Controller
                      name="allow_traps"
                      control={control}
                      render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                    />
                  </Form.Item>
                </Col>
              </Row>
            </Col>
            {watch('allow_traps') == true && (
              <Col span={24}>
                <Row gutter={[20, 20]}>
                  <Col span={12}>
                    <Form.Item
                      label={t('Allow hosts')}
                      {...getValidationStatus(errors, 'trapper_hosts')}
                      required={false}>
                      <Controller
                        name="trapper_hosts"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
            )}
          </>
        )}

        {(watch('value_type') === '0' ||
          watch('value_type') === '1' ||
          watch('value_type') === '3' ||
          watch('value_type') === '4') && (
          <Col span={24}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Populates host inventory field')}
                  {...getValidationStatus(errors, 'inventory_link')}
                  required={false}>
                  <Controller
                    name="inventory_link"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        {...field}
                        options={[
                          { label: t('None'), value: '0' },
                          { label: t('Alias'), value: '4' },
                          { label: t('Asset tag'), value: '11' },
                          { label: t('Chassis'), value: '28' },
                          { label: t('Contact'), value: '23' },
                          { label: t('Contract number'), value: '32' },
                          { label: t('HW decommissioning date'), value: '47' },
                          { label: t('HW maintenance expiry date'), value: '46' },
                          { label: t('HW installation date'), value: '45' },
                          { label: t('HW purchase date'), value: '44' },
                          { label: t('Deployment status'), value: '34' },
                          { label: t('Hardware'), value: '14' },
                          { label: t('Detailed hardware'), value: '15' },
                          { label: t('Host subnet mask'), value: '39' },
                          { label: t('Host networks'), value: '38' },
                          { label: t('Host router'), value: '40' },
                          { label: t('HW architecture'), value: '30' },
                          { label: t('Installer name'), value: '33' },
                          { label: t('Location'), value: '24' },
                          { label: t('Location latitude'), value: '25' },
                          { label: t('Location longitude'), value: '26' },
                          { label: t('MAC address A'), value: '12' },
                          { label: t('MAC address B'), value: '13' },
                          { label: t('Model'), value: '29' },
                          { label: t('Name'), value: '3' },
                          { label: t('Notes'), value: '27' },
                          { label: t('OOB IP address'), value: '41' },
                          { label: t('OOB host subnet mask'), value: '42' },
                          { label: t('OOB router'), value: '43' },
                          { label: t('OS name'), value: '5' },
                          { label: t('Detailed OS name'), value: '6' },
                          { label: t('Short OS name'), value: '7' },
                          { label: t('Primary POC mobile number'), value: '61' },
                          { label: t('Primary email'), value: '58' },
                          { label: t('Primary POC name'), value: '57' },
                          { label: t('Primary POC notes'), value: '63' },
                          { label: t('Primary POC phone A'), value: '59' },
                          { label: t('Primary POC phone B'), value: '60' },
                          { label: t('Primary POC screen name'), value: '62' },
                          { label: t('Secondary POC mobile number'), value: '68' },
                          { label: t('Secondary POC email'), value: '65' },
                          { label: t('Secondary POC name'), value: '64' },
                          { label: t('Secondary POC notes'), value: '70' },
                          { label: t('Secondary POC phone A'), value: '66' },
                          { label: t('Secondary POC phone B'), value: '67' },
                          { label: t('Secondary POC screen name'), value: '69' },
                          { label: t('Serial number A'), value: '8' },
                          { label: t('Serial number B'), value: '9' },
                          { label: t('Site address A'), value: '48' },
                          { label: t('Site address B'), value: '49' },
                          { label: t('Site address C'), value: '50' },
                          { label: t('Site city'), value: '51' },
                          { label: t('Site country'), value: '53' },
                          { label: t('Site notes'), value: '56' },
                          { label: t('Site rack location'), value: '55' },
                          { label: t('Site state'), value: '52' },
                          { label: t('Site ZIP/postal code'), value: '54' },
                          { label: t('Software'), value: '16' },
                          { label: t('Software application A'), value: '18' },
                          { label: t('Software application B'), value: '19' },
                          { label: t('Software application C'), value: '20' },
                          { label: t('Software application D'), value: '21' },
                          { label: t('Software application E'), value: '22' },
                          { label: t('Software details'), value: '17' },
                          { label: t('Tag'), value: '10' },
                          { label: t('Type'), value: '1' },
                          { label: t('Type details'), value: '2' },
                          { label: t('URL A'), value: '35' },
                          { label: t('URL B'), value: '36' },
                          { label: t('URL C'), value: '37' },
                          { label: t('Vendor'), value: '31' }
                        ]}
                      />
                    )}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>
        )}

        {watch('value_type') === '2' && (
          <Col span={24}>
            <Row gutter={[20, 20]}>
              <Col span={12}>
                <Form.Item
                  label={t('Log time format')}
                  {...getValidationStatus(errors, 'logtimefmt')}
                  required={false}>
                  <Controller
                    name="logtimefmt"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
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

export default ItemForm;
