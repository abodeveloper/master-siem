import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const IpmiForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const IPMI_AUTHTYPES = [
    {
      label: t('Default'),
      value: '-1'
    },
    {
      label: t('None'),
      value: '0'
    },
    {
      label: t('MD2'),
      value: '1'
    },
    {
      label: t('MD5'),
      value: '2'
    },
    {
      label: t('straight'),
      value: '4'
    },
    {
      label: t('OEM'),
      value: '5'
    },
    {
      label: t('RMCP+'),
      value: '6'
    }
  ];

  const IPMI_PRIVILEGES = [
    {
      label: t('Callback'),
      value: '1'
    },
    {
      label: t('User'),
      value: '2'
    },
    {
      label: t('Operator'),
      value: '3'
    },
    {
      label: t('Admin'),
      value: '4'
    },
    {
      label: t('OEM'),
      value: '5'
    }
  ];

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Authentication algorithm', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'ipmi_authtype')}
                required={false}>
                <Controller
                  name="ipmi_authtype"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={IPMI_AUTHTYPES}
                      showSearch={false}
                      disabled={readOnly}
                    />
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Privilege level', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'ipmi_privilege')}
                required={false}>
                <Controller
                  name="ipmi_privilege"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect
                      {...field}
                      options={IPMI_PRIVILEGES}
                      showSearch={false}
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
                label={t('Username', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'ipmi_username')}
                required={false}>
                <Controller
                  name="ipmi_username"
                  control={control}
                  render={({ field }) => (
                    <CustomInput
                      {...field}
                      disabled={readOnly}
                      placeholder={t('Username', { ns: 'monitoring' })}
                    />
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Password', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'ipmi_password')}
                required={false}>
                <Controller
                  name="ipmi_password"
                  control={control}
                  render={({ field }) => (
                    <CustomInput
                      {...field}
                      disabled={readOnly}
                      placeholder={t('Password', { ns: 'monitoring' })}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default IpmiForm;
