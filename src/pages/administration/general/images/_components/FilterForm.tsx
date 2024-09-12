import { Col, Form, Row } from 'antd';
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
        <Form.Item label={t('Image type', { ns: 'administration' })} required={false}>
          <Controller
            name="imagetype"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                options={[
                  { label: t('Icon', { ns: 'administration' }), value: '1' },
                  { label: t('Backgorund image', { ns: 'administration' }), value: '2' }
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
