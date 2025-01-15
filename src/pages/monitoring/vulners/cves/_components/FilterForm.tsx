import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const FilterForm = () => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors }
  } = useFormContext();

  const LEVEL_OPTIONS = [
    {
      label: t('Critical'),
      value: 'Critical'
    },
    {
      label: t('High'),
      value: 'High'
    },
    {
      label: t('Medium'),
      value: 'Medium'
    },
    {
      label: t('Low'),
      value: 'Low'
    },
    {
      label: t('None'),
      value: 'None'
    }
  ];

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Solved', { ns: 'monitoring' })} required={false}>
          <Controller
            name="solved"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Any', { ns: 'monitoring' }),
                    value: '-1'
                  },
                  {
                    label: t('Resolved', { ns: 'monitoring' }),
                    value: '1'
                  },
                  {
                    label: t('Unresolved', { ns: 'monitoring' }),
                    value: '0'
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Level', { ns: 'monitoring' })} required={false}>
          <Controller
            name="level"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={LEVEL_OPTIONS} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Host', { ns: 'monitoring' })} required={false}>
          <Controller
            name="hostname"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Host IP', { ns: 'monitoring' })} required={false}>
          <Controller
            name="host_ip"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Port', { ns: 'monitoring' })} required={false}>
          <Controller
            name="port"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
