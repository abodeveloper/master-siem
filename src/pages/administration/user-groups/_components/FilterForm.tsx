import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const FilterForm = () => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors }
  } = useFormContext();

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Name', { ns: 'administration' })} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Status', { ns: 'administration' })} required={false}>
          <Controller
            name="users_status"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Any', { ns: 'administration' }),
                    value: '-1'
                  },
                  {
                    label: t('Enabled', { ns: 'administration' }),
                    value: '0'
                  },
                  {
                    label: t('Disabeld', { ns: 'administration' }),
                    value: ' 1'
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
