import { Col, Form, Row } from 'antd';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const FilterForm = () => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors }
  } = useFormContext();

  const { options: groupsOptions } = useOptions({
    method: 'usbdevice.getusbdevicegroup',
    params: { output: 'extend' },
    options: { label: 'name', value: 'id' }
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Groups')} required={false}>
          <Controller
            name="groupids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={groupsOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
