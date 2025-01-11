import { Col, Form, Row, Space } from 'antd';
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
    params: { output: ['name', 'groupid'] },
    options: { label: 'name', value: 'groupid' }
  });

  const { data: fieldsData } = useOptions({
    method: 'inventory.fields',
    params: {}
  });

  const mappedFields: { label: string; value: string }[] = Object.entries(fieldsData)?.map(
    ([key, value]: [string, any]) => ({
      label: value.title,
      value: value.db_field
    })
  );

  const OPERATOR_TYPE = [
    {
      value: '0',
      label: t('equals', { ns: 'inventroy' })
    },
    {
      value: '2',
      label: t('contains', { ns: 'inventroy' })
    }
  ];

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Host groups', { ns: 'inventory' })} required={false}>
          <Controller
            name="groups"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Field', { ns: 'inventory' })} required={false}>
          <Space.Compact style={{ width: '100%' }}>
            <Controller
              name="field"
              control={control}
              render={({ field }) => <CustomSelect {...field} options={mappedFields} />}
            />
            <Controller
              name="exact"
              control={control}
              render={({ field }) => <CustomSelect {...field} options={OPERATOR_TYPE} />}
            />
            <Controller
              name="field_value"
              control={control}
              render={({ field }) => <CustomInput {...field} />}
            />
          </Space.Compact>
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
