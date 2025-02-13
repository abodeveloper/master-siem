import { Col, Form, Row } from 'antd';
import { HostGroupMethods } from 'api/Methods';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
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

  const { data: groupingByData } = useOptions({
    method: 'inventory.get',
    params: {}
  });

  const groupingBy = groupingByData?.map((obj: any) => {
    const key = Object.keys(obj)[0];
    const value = obj[key];
    return { label: value, value: String(value).toLowerCase() };
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Host groups', { ns: 'inventory' })} required={false}>
          <Controller
            name="groups"
            control={control}
            render={({ field }) => (
              <CustomSelectWithCheckModal
                {...field}
                label={t('Host groups', { ns: 'inventory' })}
                options={hostGroupsOptions}
                mode="multiple"
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Grouping by', { ns: 'inventory' })} required={false}>
          <Controller
            name="groupby"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={groupingBy} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
