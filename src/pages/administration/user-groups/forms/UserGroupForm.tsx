import { Col, Form, Row } from 'antd';
import { UserMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const UserGroupForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const { options: userOptions } = useOptions({
    method: UserMethods.userGet,
    params: {},
    options: { label: 'username', value: 'userid' }
  });

  const FRONTEND_ACCESS_OPTIONS = [
    {
      label: t('System default', { ns: 'administration' }),
      value: '0'
    },
    {
      label: t('Internal', { ns: 'administration' }),
      value: '1'
    },
    {
      label: t('LDAP', { ns: 'administration' }),
      value: '2'
    },
    {
      label: t('Disabled', { ns: 'administration' }),
      value: '3'
    }
  ];

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Group name', { ns: 'administration' })}
                {...getValidationStatus(errors, 'name')}
                required={true}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Users', { ns: 'administration' })}
                {...getValidationStatus(errors, 'users')}
                required={false}>
                <Controller
                  name="users"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect {...field} options={userOptions} mode="multiple" />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Frontend access', { ns: 'administration' })}
                {...getValidationStatus(errors, 'gui_access')}
                required={false}>
                <Controller
                  name="gui_access"
                  control={control}
                  render={({ field }) => (
                    <CustomSelect {...field} options={FRONTEND_ACCESS_OPTIONS} showSearch={false} />
                  )}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Enabled', { ns: 'administration' })}
                {...getValidationStatus(errors, 'users_status')}
                required={false}>
                <Controller
                  name="users_status"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Debug mode', { ns: 'administration' })}
                {...getValidationStatus(errors, 'debug_mode')}
                required={false}>
                <Controller
                  name="debug_mode"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default UserGroupForm;
