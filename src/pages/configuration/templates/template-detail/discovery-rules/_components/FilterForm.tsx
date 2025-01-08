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
    { label: t('SIEM agent', { ns: 'configuration' }), value: '0' },
    { label: t('SIEM trapper', { ns: 'configuration' }), value: '2' },
    { label: t('Simple check', { ns: 'configuration' }), value: '3' },
    { label: t('SIEM internal', { ns: 'configuration' }), value: '5' },
    { label: t('SIEM agent (active)', { ns: 'configuration' }), value: '7' },
    { label: t('Web item', { ns: 'configuration' }), value: '9' },
    { label: t('External check', { ns: 'configuration' }), value: '10' },
    { label: t('Database monitor', { ns: 'configuration' }), value: '11' },
    { label: t('IPMI agent', { ns: 'configuration' }), value: '12' },
    { label: t('SSH agent', { ns: 'configuration' }), value: '13' },
    { label: t('Telnet agent', { ns: 'configuration' }), value: '14' },
    { label: t('Calculated', { ns: 'configuration' }), value: '15' },
    { label: t('JMX agent', { ns: 'configuration' }), value: '16' },
    { label: t('SNMP trap', { ns: 'configuration' }), value: '17' },
    { label: t('Dependent item', { ns: 'configuration' }), value: '18' },
    { label: t('HTTP agent', { ns: 'configuration' }), value: '19' },
    { label: t('SNMP agent', { ns: 'configuration' }), value: '20' },
    { label: t('Script', { ns: 'configuration' }), value: '21' }
  ];

  const VALUE_TYPE_OPTIONS = [
    { label: t('All', { ns: 'configuration' }), value: '-1' },
    { label: t('Numeric (unsigned)', { ns: 'configuration' }), value: '3' },
    { label: t('Numeric (float)', { ns: 'configuration' }), value: '0' },
    { label: t('Character', { ns: 'configuration' }), value: '1' },
    { label: t('Log', { ns: 'configuration' }), value: '2' },
    { label: t('Text', { ns: 'configuration' }), value: '4' }
  ];

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Status', { ns: 'monitoring' })} required={false}>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Any', { ns: 'monitoring' }),
                    value: '-1'
                  },
                  {
                    label: t('Enabled', { ns: 'monitoring' }),
                    value: '0'
                  },
                  {
                    label: t('Disabeld', { ns: 'monitoring' }),
                    value: '1'
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Name', { ns: 'monitoring' })} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Key', { ns: 'monitoring' })} required={false}>
          <Controller
            name="key"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item label={t('Host groups', { ns: 'monitoring' })} required={false}>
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
        <Form.Item label={t('Templates', { ns: 'monitoring' })} required={false}>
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
        <Form.Item label={t('Type', { ns: 'monitoring' })} required={false}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={TYPE_OPTIONS} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Update interval', { ns: 'monitoring' })} required={false}>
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
