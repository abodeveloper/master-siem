import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const ProxyForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Proxy name', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'host')}
                required={true}>
                <Controller
                  name="host"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Proxy mode', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'status')}
                required={false}>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        {
                          label: t('Active', { ns: 'monitoring' }),
                          value: '5'
                        },
                        {
                          label: t('Passive', { ns: 'monitoring' }),
                          value: '6'
                        }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {watch('status') == '6' && (
          <Col span={12}>
            <Form.Item label={t('Interface', { ns: 'monitoring' })} required={true}>
              <>
                <Row gutter={[20, 20]}>
                  <Col span={7}>
                    <Form.Item
                      label={t('IP address', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'interface.ip')}
                      required={false}>
                      <Controller
                        name="interface.ip"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={7}>
                    <Form.Item
                      label={t('DNS name', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'interface.dns')}
                      required={false}>
                      <Controller
                        name="interface.dns"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Port', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'interface.port')}
                      required={false}>
                      <Controller
                        name="interface.port"
                        control={control}
                        render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={4}>
                    <Form.Item
                      label={t('Connect to', { ns: 'monitoring' })}
                      {...getValidationStatus(errors, 'interface.useip')}
                      required={false}>
                      <Controller
                        name="interface.useip"
                        control={control}
                        render={({ field }) => (
                          <CustomRadioButtons
                            {...field}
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
              </>
            </Form.Item>
          </Col>
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Proxy address', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'proxy_address')}
                required={false}>
                <Controller
                  name="proxy_address"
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
      </Row>
    </>
  );
};

export default ProxyForm;
