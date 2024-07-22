import { Col, Form, Row } from 'antd';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useHostGroups from 'hooks/api/useHostGroups';
import useSeverity from 'hooks/options/useSeverity';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const FilterForm = () => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors }
  } = useFormContext();
  const { hostGroupsOptions } = useHostGroups();
  const SEVERITY_OPTIONS = useSeverity();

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
                    value: 0
                  },
                  {
                    label: t('Disabeld', { ns: 'monitoring' }),
                    value: 1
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
