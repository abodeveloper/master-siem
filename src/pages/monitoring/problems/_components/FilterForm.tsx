import { Col, Form, Row } from 'antd';
import { HostGroupMethods, HostMethods } from 'api/Methods';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import useSeverity from 'hooks/options/useSeverity';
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
  const { options: hostsOptions } = useOptions({
    method: HostMethods.hostGet,
    params: {},
    options: { label: 'name', value: 'hostid' }
  });
  const SEVERITY_OPTIONS = useSeverity();

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Show', { ns: 'monitoring' })} required={false}>
          <Controller
            name="recent"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Recent problems', { ns: 'monitoring' }),
                    value: false
                  },
                  {
                    label: t('Problem', { ns: 'monitoring' }),
                    value: true
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Problem', { ns: 'monitoring' })} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('Name', { ns: 'monitoring' })} />
            )}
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
        <Form.Item label={t('Hosts', { ns: 'monitoring' })} required={false}>
          <Controller
            name="hostids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={hostsOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Severity', { ns: 'monitoring' })} required={false}>
          <Controller
            name="severities"
            control={control}
            render={({ field }) => <CustomCheckboxGroup {...field} options={SEVERITY_OPTIONS} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
