import { Col, Form, Row } from 'antd';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const EncyriptionForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const CONNECTIONS_FROM_HOST = [
    {
      label: t('No encryption'),
      value: '1'
    },
    {
      label: t('PSK'),
      value: '2'
    },
    {
      label: t('Certificate'),
      value: '4'
    }
  ];

  const CONNECTIONS_TO_HOST = [
    {
      label: t('No encryption'),
      value: '1'
    },
    {
      label: t('PSK'),
      value: '2'
    },
    {
      label: t('Certificate'),
      value: '4'
    }
  ];

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Form.Item
                label={t('Connections to host', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'tls_connect')}
                required={false}>
                <Controller
                  name="tls_connect"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={CONNECTIONS_TO_HOST}
                      disabled={readOnly || watch('status') === '5'}
                    />
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item
                label={t('Connections from host', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'tls_accept')}
                required={false}>
                <Controller
                  name="tls_accept"
                  control={control}
                  render={({ field }) => (
                    <CustomCheckboxGroup
                      {...field}
                      span={24}
                      options={CONNECTIONS_FROM_HOST}
                      disabled={readOnly || watch('status') === '6'}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
        {(watch('tls_connect') == '2' || watch('tls_accept').includes('2')) && (
          <Col span={24}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('PSK identity', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'tls_psk_identity')}
                  required={true}>
                  <Controller
                    name="tls_psk_identity"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('PSK', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'tls_psk')}
                  required={true}>
                  <Controller
                    name="tls_psk"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>
        )}

        {(watch('tls_connect') == '4' || watch('tls_accept').includes('4')) && (
          <Col span={24}>
            <Row gutter={[20, 20]}>
              <Col span={6}>
                <Form.Item
                  label={t('Issuer', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'tls_issuer')}
                  required={false}>
                  <Controller
                    name="tls_issuer"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item
                  label={t('Subject', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'tls_subject')}
                  required={false}>
                  <Controller
                    name="tls_subject"
                    control={control}
                    render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Col>
        )}
      </Row>
    </>
  );
};

export default EncyriptionForm;
