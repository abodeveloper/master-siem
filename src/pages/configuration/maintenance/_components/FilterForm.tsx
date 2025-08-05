import { Col, Form, Row } from 'antd';
import { HostGroupMethods } from 'api/Methods';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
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

  const { options: hostGroupsOptions } = useOptions({
    method: HostGroupMethods.hostGroupGet,
    params: { output: ['name', 'groupid'] },
    options: { label: 'name', value: 'groupid' }
  });

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Status')} required={false}>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Any'),
                    value: '-1'
                  },
                  {
                    label: t('Active'),
                    value: '0'
                  },
                  {
                    label: t('Approaching'),
                    value: '1'
                  },
                  {
                    label: t('Expired'),
                    value: '2'
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Host groups')} required={false}>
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
        <Form.Item label={t('Name')} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <CustomInput {...field} placeholder={t('Name')} />}
          />
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
