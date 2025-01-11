import { Col, Form, Row } from 'antd';
import { UserGroupMethods, UserRoleMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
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

  const { options: userRoleOptions } = useOptions({
    method: UserRoleMethods.userRoleGet,
    params: { output: ['name', 'roleid'] },
    options: { label: 'name', value: 'roleid' }
  });

  const { options: userGroupOptions } = useOptions({
    method: UserGroupMethods.userGroupGet,
    params: { output: ['name', 'usrgrpid'] },
    options: { label: 'name', value: 'usrgrpid' }
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Username', { ns: 'administration' })} required={false}>
          <Controller
            name="username"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Name', { ns: 'administration' })} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Last name', { ns: 'administration' })} required={false}>
          <Controller
            name="surname"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('User roles', { ns: 'administration' })} required={false}>
          <Controller
            name="roleid"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={userRoleOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('User group', { ns: 'administration' })} required={false}>
          <Controller
            name="usrgrpids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={userGroupOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
