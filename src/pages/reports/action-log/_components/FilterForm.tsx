import { Col, Form, Row } from 'antd';
import { UserMethods } from 'api/Methods';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import useAuditResource from 'hooks/options/useAuditResourcesAndActions';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

const FilterForm = () => {
  const { t } = useTranslation();
  const {
    control,
    formState: { errors }
  } = useFormContext();

  const { RESOURCE_TYPES, ACTIONS } = useAuditResource();

  const { options: usersOptions } = useOptions({
    method: UserMethods.userGet,
    params: {},
    options: { label: 'username', value: 'userid' }
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Users', { ns: 'reports' })} required={false}>
          <Controller
            name="userid"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={usersOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Resource', { ns: 'reports' })} required={false}>
          <Controller
            name="resourcetype"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={RESOURCE_TYPES} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Resource ID', { ns: 'reports' })} required={false}>
          <Controller
            name="resourceid"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Recordset ID', { ns: 'reports' })} required={false}>
          <Controller
            name="recordsetid"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Users', { ns: 'reports' })} required={false}>
          <Controller
            name="userid"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={usersOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Actions', { ns: 'reports' })} required={false}>
          <Controller
            name="action"
            control={control}
            render={({ field }) => <CustomCheckboxGroup {...field} options={ACTIONS} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
