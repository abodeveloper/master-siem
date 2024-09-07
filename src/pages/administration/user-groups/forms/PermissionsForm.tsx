import { Col, Form, Row } from 'antd';
import { UserRoleMethods } from 'api/Methods';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const PermissionsForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const { options: userRoleOptions } = useOptions({
    method: UserRoleMethods.userRoleGet,
    params: {},
    options: { label: 'name', value: 'roleid' }
  });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Role', { ns: 'administration' })}
                {...getValidationStatus(errors, 'roleid')}
                required={true}>
                <Controller
                  name="roleid"
                  control={control}
                  render={({ field }) => <CustomSelect {...field} options={userRoleOptions} />}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
};

export default PermissionsForm;
