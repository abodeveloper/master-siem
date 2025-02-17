import { Col, Form, Input, Row } from 'antd';
import { UserGroupMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import useOptions from 'hooks/api/useOptions';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const UserForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const { options: userGroupOptions } = useOptions({
    method: UserGroupMethods.userGroupGet,
    params: {},
    options: { label: 'name', value: 'usrgrpid' }
  });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Username', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'username')}
                required={true}>
                <Controller
                  name="username"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Groups', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'usrgrps')}
                required={true}>
                <Controller
                  name="usrgrps"
                  control={control}
                  render={({ field }) => (
                    <CustomSelectWithCheckModal
                      {...field}
                      label={t('Groups')}
                      options={userGroupOptions}
                      mode="multiple"
                    />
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
                label={t('Name', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'name')}
                required={false}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Last name', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'surname')}
                required={false}>
                <Controller
                  name="surname"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Password', { ns: 'administration' })}
                {...getValidationStatus(errors, 'passwd')}
                required={true}>
                <Controller
                  name="passwd"
                  control={control}
                  render={({ field }) => <Input.Password {...field} size={'small'} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Password (once again)', { ns: 'administration' })}
                {...getValidationStatus(errors, 'passwd2')}
                required={true}>
                <Controller
                  name="passwd2"
                  control={control}
                  render={({ field }) => <Input.Password {...field} size={'small'} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Auto login', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'autologin')}
                required={false}>
                <Controller
                  name="autologin"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Auto logout', { ns: 'administration' })}
                {...getValidationStatus(errors, 'autologout')}
                required={true}>
                <Controller
                  name="autologout"
                  control={control}
                  render={({ field }) => (
                    <Controller
                      name="autologout"
                      control={control}
                      render={({ field }) => (
                        <CustomInput
                          {...field}
                          addonBefore={
                            <Controller
                              name="autologout_status"
                              control={control}
                              render={({ field }) => (
                                <CustomSwitch {...field} disabled={readOnly} />
                              )}
                            />
                          }
                          disabled={watch('autologout_status') === false || readOnly}
                        />
                      )}
                    />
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
                label={t('Refresh', { ns: 'monitoring' })}
                {...getValidationStatus(errors, 'refresh')}
                required={true}>
                <Controller
                  name="refresh"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default UserForm;
