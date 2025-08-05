import { Col, Form, Input, Row } from 'antd';
import { UserGroupMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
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

  const changePassword = watch('password_changed');

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={24}>
              <Form.Item
                label={t('Change password')}
                {...getValidationStatus(errors, 'password_changed')}
                required={false}>
                <Controller
                  name="password_changed"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            {changePassword && (
              <Col span={24}>
                <Row gutter={[20, 20]}>
                  <Col span={6}>
                    <Form.Item
                      label={t('Password')}
                      {...getValidationStatus(errors, 'password1')}
                      required={true}>
                      <Controller
                        name="password1"
                        control={control}
                        render={({ field }) => <Input.Password {...field} size={'small'} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      label={t('Password (once again)')}
                      {...getValidationStatus(errors, 'password2')}
                      required={true}>
                      <Controller
                        name="password2"
                        control={control}
                        render={({ field }) => <Input.Password {...field} size={'small'} />}
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
            )}
          </Row>
        </Col>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Refresh')}
                {...getValidationStatus(errors, 'refresh')}
                required={true}>
                <Controller
                  name="refresh"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Rows per page')}
                {...getValidationStatus(errors, 'rows_per_page')}
                required={true}>
                <Controller
                  name="rows_per_page"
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
