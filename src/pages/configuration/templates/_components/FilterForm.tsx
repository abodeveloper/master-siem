import { Col, Form, Row } from 'antd';
import { HostGroupMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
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
  const { options: hostGroupsOptions } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: {},
    options: { label: 'name', value: 'groupid' }
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Name', { ns: 'configuration' })} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('Name', { ns: 'configuration' })} />
            )}
          />
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item label={t('Host groups', { ns: 'configuration' })} required={false}>
          <Controller
            name="groupids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
