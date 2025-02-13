import { Col, Form, Row } from 'antd';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
import useOptions from 'hooks/api/useOptions';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const FilterForm = () => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors }
  } = useFormContext();

  const { options: dRulesOptions } = useOptions({
    method: 'drule.get',
    params: { output: ['name', 'druleid'] },
    options: { label: 'name', value: 'druleid' }
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Discovery rule', { ns: 'monitoring' })} required={false}>
          <Controller
            name="druleids"
            control={control}
            render={({ field }) => (
              <CustomSelectWithCheckModal
                {...field}
                label={t('Discovery rule', { ns: 'monitoring' })}
                options={dRulesOptions}
                mode="multiple"
              />
            )}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
