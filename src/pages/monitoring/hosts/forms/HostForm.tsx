import { Col, Form, Row } from 'antd';
import { HostGroupMethods, TemplateMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
import useOptions from 'hooks/api/useOptions';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const HostForm: React.FC<Props> = ({ readOnly }) => {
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

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={6}>
          <Form.Item
            label={t('Host name', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'host')}
            required={true}>
            <Controller
              name="host"
              control={control}
              render={({ field }) => (
                <CustomInput
                  {...field}
                  disabled={readOnly}
                  placeholder={t('Host name', { ns: 'monitoring' })}
                />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Visible name', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'name')}
            required={false}>
            <Controller
              name="name"
              control={control}
              render={({ field }) => (
                <CustomInput
                  {...field}
                  disabled={readOnly}
                  placeholder={t('Visible name', { ns: 'monitoring' })}
                />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Templates', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'templates')}
            required={false}>
            <Controller
              name="templates"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} options={templatesOptions} mode="multiple" />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Host groups', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'groups')}
            required={true}>
            <Controller
              name="groups"
              control={control}
              render={({ field }) => (
                <CustomSelect {...field} options={hostGroupsOptions} mode="multiple" />
              )}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Description', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'description')}
            required={false}>
            <Controller
              name="description"
              control={control}
              render={({ field }) => <CustomTextarea {...field} disabled={readOnly} />}
            />
          </Form.Item>
        </Col>
        <Col span={6}>
          <Form.Item
            label={t('Enabled', { ns: 'monitoring' })}
            {...getValidationStatus(errors, 'status')}
            required={false}>
            <Controller
              name="status"
              control={control}
              render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
            />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default HostForm;
