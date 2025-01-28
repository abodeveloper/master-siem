import { Col, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomScriptInput from 'components/form-elements/custom-script-input/CustomScriptInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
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
        <Form.Item label={t('Scope', { ns: 'administration' })} required={false}>
          <Controller
            name="scope"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                options={[
                  {
                    label: t('Any', { ns: 'administration' }),
                    value: '-1'
                  },
                  {
                    label: t('Action operation', { ns: 'administration' }),
                    value: '1'
                  },
                  {
                    label: t('Manual host action', { ns: 'administration' }),
                    value: '2'
                  },
                  {
                    label: t('Manual event action', { ns: 'administration' }),
                    value: '4'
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
