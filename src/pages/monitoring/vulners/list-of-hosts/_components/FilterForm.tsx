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

  const STATE_TYPE = [
    {
      value: 'open',
      label: t('Open')
    },
    {
      value: 'closed',
      label: t('Closed')
    },
    {
      value: 'filtered',
      label: t('Filtered')
    },
    {
      value: 'unfiltered',
      label: t('Unfiltered')
    },
    {
      value: 'open|filtered',
      label: t('Open | Filtered')
    },
    {
      value: 'closed|filtered',
      label: t('Closed | Filtered')
    }
  ];

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Status', { ns: 'monitoring' })} required={false}>
          <Controller
            name="has_cve"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('All', { ns: 'monitoring' }),
                    value: '-1'
                  },
                  {
                    label: t('Vulnerable', { ns: 'monitoring' }),
                    value: '1'
                  },
                  {
                    label: t('Secure', { ns: 'monitoring' }),
                    value: '0'
                  }
                ]}
              />
            )}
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
      <Col span={24}>
        <Form.Item label={t('Port state', { ns: 'monitoring' })} required={false}>
          <Controller
            name="state"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={STATE_TYPE} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
