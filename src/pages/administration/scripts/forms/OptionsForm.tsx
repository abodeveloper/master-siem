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

const OptionsForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const CONCURRENT_SESSIONS = [
    {
      label: t('One'),
      value: '1'
    },
    {
      label: t('Unlimited'),
      value: '0'
    },
    {
      label: t('Custom'),
      value: 'custom'
    }
  ];

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Concurrent sessions', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'maxsessions')}
                required={false}>
                <Controller
                  name="maxsessions"
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={CONCURRENT_SESSIONS}
                      disabled={readOnly}
                    />
                  )}
                />
              </Form.Item>
            </Col>
            {watch('maxsessions') === 'custom' && (
              <Col span={6}>
                <Form.Item
                  label={t('Custom (0-100)', { ns: 'monitoring' })}
                  {...getValidationStatus(errors, 'custom_maxsessions')}
                  required={false}>
                  <Controller
                    name="custom_maxsessions"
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
            <Col span={6}>
              <Form.Item
                label={t('Attempts', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'maxattempts')}
                required={true}>
                <Controller
                  name="maxattempts"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Attempt interval', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'attempt_interval')}
                required={true}>
                <Controller
                  name="attempt_interval"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default OptionsForm;
