import { Col, Flex, Form, Row, Tabs, Typography } from 'antd';
import ApiService from 'api/ApiService';
import CustomBreadCrumb from 'components/atoms/custom-breadcrumb/CustomBreadCrumb';
import CustomTabs from 'components/atoms/custom-tabs/CustomTabs';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomRadio from 'components/form-elements/custom-radio/CustomRadio';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import BackButton from 'components/molecules/back-button/BackButton';
import CardForForm from 'components/molecules/card-for-form/CardForForm';
import CustomDataTable from 'components/molecules/custom-data-table/CustomDataTable';
import CustomTitle from 'components/molecules/custom-title/CustomTitle';
import { get, isEmpty } from 'lodash';
import { useEffect } from 'react';
import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useQuery } from 'react-query';
import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { useDetailBreadcrumbItems } from '../breadcrumbs/useDetailBreadcrumbItems';

const StyledPage = styled.div``;

const HostInventoryDetailPage = () => {
  const { t } = useTranslation();

  const { id } = useParams();

  const hostInventory = useQuery({
    queryKey: ['host-inventory-one', id],
    queryFn: () =>
      ApiService.AnyRequest('hostinventory.get', {
        hostid: id
      })
  });

  const BREADCRUMB_ITEMS = useDetailBreadcrumbItems({
    data: get(hostInventory, 'data', {}),
    loading: hostInventory.isLoading
  });

  return (
    <StyledPage>
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <Flex align="center" justify="space-between" style={{ height: '100%' }}>
            <CustomTitle>{t('Host inventory', { ns: 'monitoring' })}</CustomTitle>
            <BackButton />
          </Flex>
        </Col>
        <Col span={24}>
          <CustomBreadCrumb items={BREADCRUMB_ITEMS} />
        </Col>
        <Col span={24}>
          <CustomTabs>
            <Tabs.TabPane tab={t('Overview')} key="1">
              <Overview
                host={get(hostInventory, 'data.host')}
                isLoading={hostInventory.isLoading}
              />
            </Tabs.TabPane>
            <Tabs.TabPane tab={t('Details')} key="2">
              <Details host={get(hostInventory, 'data.host')} isLoading={hostInventory.isLoading} />
            </Tabs.TabPane>
          </CustomTabs>
        </Col>
      </Row>
    </StyledPage>
  );
};

export default HostInventoryDetailPage;

const Overview = ({ host, isLoading }: any) => {
  const { t } = useTranslation();

  const INTERFACE_TYPES = [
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

  const { control, getValues, watch, reset } = useForm<any>({
    defaultValues: { interfaces: [...get(host, 'interfaces', [])] }
  });

  useEffect(() => {
    reset({ interfaces: get(host, 'interfaces', []) });
  }, [host]);

  const { fields: interfaces } = useFieldArray({
    control,
    name: 'interfaces'
  });

  const DATA = [
    {
      parameter: t('Host name'),
      value: <Typography.Text>{get(host, 'host', '')}</Typography.Text>
    },
    {
      parameter: t('Agent interfaces'),
      value: (
        <>
          <Form layout="vertical" size="small">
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
                                <Form.Item label={t('Type')} required={false}>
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
                                        <Form.Item label={t('IP address    ')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.ip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('DNS name')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.dns`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('Port')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.port`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item label={t('Connect to', { ns: 'monitoring' })}>
                                          <Controller
                                            name={`interfaces.${index}.useip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadioButtons
                                                {...field}
                                                disabled={true}
                                                options={[
                                                  {
                                                    label: t('IP', { ns: 'monitoring' }),
                                                    value: '1'
                                                  },
                                                  {
                                                    label: t('DNS', { ns: 'monitoring' }),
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
                                      label={t('Default', { ns: 'monitoring' })}
                                      required={false}>
                                      <Controller
                                        name={`interfaces.${index}.main`}
                                        control={control}
                                        render={({ field }) => (
                                          <CustomRadio
                                            {...field}
                                            disabled={true}
                                            checked={getValues(`interfaces.${index}.main`) == 1}
                                          />
                                        )}
                                      />
                                    </Form.Item>
                                  </Col>
                                </Row>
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
                                <Form.Item label={t('Type')} required={false}>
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
                                        <Form.Item label={t('IP address')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.ip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('DNS name')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.dns`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('Port')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.port`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item label={t('Connect to', { ns: 'monitoring' })}>
                                          <Controller
                                            name={`interfaces.${index}.useip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadioButtons
                                                {...field}
                                                disabled={true}
                                                options={[
                                                  {
                                                    label: t('IP', { ns: 'monitoring' }),
                                                    value: '1'
                                                  },
                                                  {
                                                    label: t('DNS', { ns: 'monitoring' }),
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
                                        <Form.Item label={t('SNMP version', { ns: 'monitoring' })}>
                                          <Controller
                                            name={`interfaces.${index}.details.version`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomSelect
                                                {...field}
                                                disabled={true}
                                                options={[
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
                                                ]}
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
                                              label={t('SNMP community', {
                                                ns: 'monitoring'
                                              })}
                                              required={true}>
                                              <Controller
                                                name={`interfaces.${index}.details.community`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomInput disabled={true} {...field} />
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
                                              label={t('Context name', { ns: 'monitoring' })}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.details.contextname`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomInput disabled={true} {...field} />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('Security name', { ns: 'monitoring' })}
                                              required={false}>
                                              <Controller
                                                name={`interfaces.${index}.details.securityname`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomInput disabled={true} {...field} />
                                                )}
                                              />
                                            </Form.Item>
                                          </Col>
                                          <Col span={7}>
                                            <Form.Item
                                              label={t('Security level', {
                                                ns: 'monitoring'
                                              })}>
                                              <Controller
                                                name={`interfaces.${index}.details.securitylevel`}
                                                control={control}
                                                render={({ field }) => (
                                                  <CustomSelect
                                                    {...field}
                                                    disabled={true}
                                                    options={[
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
                                                    ]}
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
                                                  })}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.authprotocol`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomSelect
                                                        {...field}
                                                        disabled={true}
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
                                                  required={false}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.authpassphrase`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomInput disabled={true} {...field} />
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
                                                  })}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.authprotocol`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomSelect
                                                        {...field}
                                                        disabled={true}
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
                                                  required={false}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.authpassphrase`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomInput disabled={true} {...field} />
                                                    )}
                                                  />
                                                </Form.Item>
                                              </Col>
                                              <Col span={7}>
                                                <Form.Item
                                                  label={t('Privacy protocol', {
                                                    ns: 'monitoring'
                                                  })}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.privprotocol`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomSelect
                                                        {...field}
                                                        disabled={true}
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
                                                  required={false}>
                                                  <Controller
                                                    name={`interfaces.${index}.details.privpassphrase`}
                                                    control={control}
                                                    render={({ field }) => (
                                                      <CustomInput {...field} disabled={true} />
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
                                          label={t('Use bulk requests', { ns: 'monitoring' })}>
                                          <Controller
                                            name={`interfaces.${index}.details.bulk`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomSwitch {...field} disabled={true} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                    </Row>
                                  </Col>
                                  <Col span={3}>
                                    <Form.Item
                                      label={t('Default', { ns: 'monitoring' })}
                                      required={false}>
                                      <Controller
                                        name={`interfaces.${index}.main`}
                                        control={control}
                                        render={({ field }) => (
                                          <CustomRadio
                                            {...field}
                                            checked={getValues(`interfaces.${index}.main`) == 1}
                                            disabled={true}
                                          />
                                        )}
                                      />
                                    </Form.Item>
                                  </Col>
                                </Row>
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
                                <Form.Item label={t('Type')} required={false}>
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
                                        <Form.Item label={t('IP address')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.ip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('DNS name')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.dns`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('Port')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.port`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item label={t('Connect to', { ns: 'monitoring' })}>
                                          <Controller
                                            name={`interfaces.${index}.useip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadioButtons
                                                {...field}
                                                disabled={true}
                                                options={[
                                                  {
                                                    label: t('IP', { ns: 'monitoring' }),
                                                    value: '1'
                                                  },
                                                  {
                                                    label: t('DNS', { ns: 'monitoring' }),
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
                                      label={t('Default', { ns: 'monitoring' })}
                                      required={false}>
                                      <Controller
                                        name={`interfaces.${index}.main`}
                                        control={control}
                                        render={({ field }) => (
                                          <CustomRadio
                                            {...field}
                                            checked={getValues(`interfaces.${index}.main`) == 1}
                                            disabled={true}
                                          />
                                        )}
                                      />
                                    </Form.Item>
                                  </Col>
                                </Row>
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
                                <Form.Item label={t('Type')} required={false}>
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
                                        <Form.Item label={t('IP address')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.ip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('DNS name')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.dns`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={7}>
                                        <Form.Item label={t('Port')} required={false}>
                                          <Controller
                                            name={`interfaces.${index}.port`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomInput disabled={true} {...field} />
                                            )}
                                          />
                                        </Form.Item>
                                      </Col>
                                      <Col span={3}>
                                        <Form.Item label={t('Connect to', { ns: 'monitoring' })}>
                                          <Controller
                                            name={`interfaces.${index}.useip`}
                                            control={control}
                                            render={({ field }) => (
                                              <CustomRadioButtons
                                                {...field}
                                                disabled={true}
                                                options={[
                                                  {
                                                    label: t('IP', { ns: 'monitoring' }),
                                                    value: '1'
                                                  },
                                                  {
                                                    label: t('DNS', { ns: 'monitoring' }),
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
                                      label={t('Default', { ns: 'monitoring' })}
                                      required={false}>
                                      <Controller
                                        name={`interfaces.${index}.main`}
                                        control={control}
                                        render={({ field }) => (
                                          <CustomRadio
                                            {...field}
                                            checked={getValues(`interfaces.${index}.main`) == 1}
                                            disabled={true}
                                          />
                                        )}
                                      />
                                    </Form.Item>
                                  </Col>
                                </Row>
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
          </Form>
        </>
      )
    },
    {
      parameter: t('OS'),
      value: <Typography.Text>{get(host, 'inventory.os', '')}</Typography.Text>
    },
    {
      parameter: t('Monitoring'),
      value: (
        <Flex gap={'large'}>
          <Link to={`/monitoring/hosts/web-scenarios?hostids=${get(host, 'hostid')}`}>
            {t('Web')}
          </Link>
          <Link to={`/monitoring/latest-data?hostids=${get(host, 'hostid')}`}>
            {t('Latest data')}
          </Link>
          <Link to={`/monitoring/problems?hostids=${get(host, 'hostid')}`}>{t('Problems')}</Link>
          <Link to={`/monitoring/hosts/graphs/${get(host, 'hostid')}`}>{t('Graphs')}</Link>
          <Link to={`/monitoring/hosts/dashboards/${get(host, 'hostid')}`}>{t('Dashboards')}</Link>
        </Flex>
      )
    },
    {
      parameter: t('Configuration'),
      value: (
        <Flex gap={'large'}>
          <Link to={`/monitoring/hosts/update/${get(host, 'hostid')}`}>{t('Host')}</Link>
          <Link to={`/configuration/hosts/items?hostids=${get(host, 'hostid')}`}>{t('Items')}</Link>
          <Link to={`/configuration/hosts/triggers?hostids=${get(host, 'hostid')}`}>
            {t('Triggers')}
          </Link>
          <Link to={`/configuration/hosts/graphs?hostids=${get(host, 'hostid')}`}>
            {t('Graphs')}
          </Link>
          <Link to={`/configuration/hosts/discovery-rules?hostids=${get(host, 'hostid')}`}>
            {t('Discovery')}
          </Link>
          <Link to={`/configuration/hosts/web-scenarios?hostids=${get(host, 'hostid')}`}>
            {t('Web')}
          </Link>
        </Flex>
      )
    }
  ];

  const DATA_COLUMNS = [
    {
      title: '',
      dataIndex: 'parameter'
    },
    {
      title: '',
      dataIndex: 'value'
    }
  ];

  return (
    <div>
      <CustomDataTable
        columns={DATA_COLUMNS}
        dataSource={DATA}
        loading={isLoading}
        showHeader={false}
        showNumbers={false}
      />
    </div>
  );
};

const Details = ({ host, isLoading }: any) => {
  const { t } = useTranslation();

  const DATA = [
    {
      parameter: t('Name'),
      value: <Typography.Text>{get(host, 'host', '')}</Typography.Text>
    },
    {
      parameter: t('OS'),
      value: <Typography.Text>{get(host, 'inventory.os', '')}</Typography.Text>
    }
  ];

  const DATA_COLUMNS = [
    {
      title: '',
      dataIndex: 'parameter'
    },
    {
      title: '',
      dataIndex: 'value'
    }
  ];

  return (
    <div>
      <CustomDataTable
        columns={DATA_COLUMNS}
        dataSource={DATA}
        loading={isLoading}
        showHeader={false}
        showNumbers={false}
      />
    </div>
  );
};
