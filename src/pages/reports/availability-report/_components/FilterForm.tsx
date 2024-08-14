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
        <Form.Item label={t('Mode', { ns: 'configuration' })} required={false}>
          <Controller
            name="mode"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                options={[
                  { label: t('By host', { ns: 'reports' }), value: '0' },
                  { label: t('By trigger template', { ns: 'reports' }), value: '1' }
                ]}
                showSearch={false}
              />
            )}
          />
        </Form.Item>
      </Col>
      {/* <Col span={24}>
        <Form.Item label={t('Host groups', { ns: 'configuration' })} required={false}>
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
        <Form.Item label={t('Hosts', { ns: 'configuration' })} required={false}>
          <Controller
            name="hostids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={hostsOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col> */}
    </Row>
  );
};

export default FilterForm;
