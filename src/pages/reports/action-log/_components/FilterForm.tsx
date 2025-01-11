import { Col, Form, Row } from 'antd';
import { UserMethods } from 'api/Methods';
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

  const { options: usersOptions } = useOptions({
    method: UserMethods.userGet,
    params: { output: ['username', 'userid'] },
    options: { label: 'username', value: 'userid' }
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Recipients', { ns: 'reports' })} required={false}>
          <Controller
            name="recipients"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={usersOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
