import { Col, Form, Row } from 'antd';
import { HostGroupMethods, TemplateMethods } from 'api/Methods';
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

  const { options: templatesOptions } = useOptions({
    method: TemplateMethods.templateGet,
    params: {},
    options: { label: 'name', value: 'templateid' }
  });

  const SEVERITY_OPTIONS = useSeverity();

  const INTERFACES_TYPES = [
    {
      label: t('Agent', { ns: 'monitoring' }),
      value: '1'
    },
    {
      label: t('SNMP', { ns: 'monitoring' }),
      value: '2'
    },
    {
      label: t('IPMI', { ns: 'monitoring' }),
      value: '3'
    },
    {
      label: t('JMX', { ns: 'monitoring' }),
      value: '4'
    }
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
                    value: -1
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
      <Col span={24}>
        <Form.Item label={t('Name', { ns: 'monitoring' })} required={false}>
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
        <Form.Item label={t('IP', { ns: 'monitoring' })} required={false}>
          <Controller
            name="ip"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('IP', { ns: 'monitoring' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('DNS', { ns: 'monitoring' })} required={false}>
          <Controller
            name="dns"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('DNS', { ns: 'monitoring' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Port', { ns: 'monitoring' })} required={false}>
          <Controller
            name="port"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('Port', { ns: 'monitoring' })} />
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
        <Form.Item label={t('Templates', { ns: 'monitoring' })} required={false}>
          <Controller
            name="templateids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={templatesOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Interface type', { ns: 'monitoring' })} required={false}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={INTERFACES_TYPES} />}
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
