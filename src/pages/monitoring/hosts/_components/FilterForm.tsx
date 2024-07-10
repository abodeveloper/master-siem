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
        <Form.Item label={t('Status', { ns: 'problems' })} required={false}>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Any', { ns: 'problems' }),
                    value: -1
                  },
                  {
                    label: t('Enabled', { ns: 'problems' }),
                    value: 0
                  },
                  {
                    label: t('Disabeld', { ns: 'problems' }),
                    value: 1
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Name', { ns: 'problems' })} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('Name', { ns: 'problems' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('IP', { ns: 'problems' })} required={false}>
          <Controller
            name="ip"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('IP', { ns: 'problems' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('DNS', { ns: 'problems' })} required={false}>
          <Controller
            name="dns"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('DNS', { ns: 'problems' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Port', { ns: 'problems' })} required={false}>
          <Controller
            name="port"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('Port', { ns: 'problems' })} />
            )}
          />
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item label={t('Host groups', { ns: 'problems' })} required={false}>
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
        <Form.Item label={t('Severity', { ns: 'problems' })} required={false}>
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
