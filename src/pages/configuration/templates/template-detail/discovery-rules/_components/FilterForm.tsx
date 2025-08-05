import { Col, Form, Row } from 'antd';
import { HostGroupMethods, TemplateMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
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

  const { options: templateOptions } = useOptions({
    method: TemplateMethods.templateGet,
    params: {},
    options: { label: 'name', value: 'templateid' }
  });

  const TYPE_OPTIONS = [
    { label: t('SIEM agent'), value: '0' },
    { label: t('SIEM trapper'), value: '2' },
    { label: t('Simple check'), value: '3' },
    { label: t('SIEM internal'), value: '5' },
    { label: t('SIEM agent (active)'), value: '7' },
    { label: t('Web item'), value: '9' },
    { label: t('External check'), value: '10' },
    { label: t('Database monitor'), value: '11' },
    { label: t('IPMI agent'), value: '12' },
    { label: t('SSH agent'), value: '13' },
    { label: t('Telnet agent'), value: '14' },
    { label: t('Calculated'), value: '15' },
    { label: t('JMX agent'), value: '16' },
    { label: t('SNMP trap'), value: '17' },
    { label: t('Dependent item'), value: '18' },
    { label: t('HTTP agent'), value: '19' },
    { label: t('SNMP agent'), value: '20' },
    { label: t('Script'), value: '21' }
  ];

  const VALUE_TYPE_OPTIONS = [
    { label: t('All'), value: '-1' },
    { label: t('Numeric (unsigned)'), value: '3' },
    { label: t('Numeric (float)'), value: '0' },
    { label: t('Character'), value: '1' },
    { label: t('Log'), value: '2' },
    { label: t('Text'), value: '4' }
  ];

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Status')} required={false}>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Any'),
                    value: '-1'
                  },
                  {
                    label: t('Enabled'),
                    value: '0'
                  },
                  {
                    label: t('Disabeld'),
                    value: '1'
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Name')} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Key')} required={false}>
          <Controller
            name="key"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item label={t('Host groups')} required={false}>
          <Controller
            name="groupids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Templates')} required={false}>
          <Controller
            name="templateids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={templateOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Type')} required={false}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={TYPE_OPTIONS} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Update interval')} required={false}>
          <Controller
            name="delay"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
