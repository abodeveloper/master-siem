import { Col, Flex, Form, Row } from 'antd';
import { HostGroupMethods, HostMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import useSeverity from 'hooks/options/useSeverity';
import React from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
const FilterForm = () => {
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

  const { options: hostsOptions } = useOptions({
    method: HostMethods.hostGet,
    params: {},
    options: { label: 'name', value: 'hostid' }
  });

  const SEVERITY_OPTIONS = useSeverity();

  const {
    fields: tagFields,
    append: appendTag,
    remove: removeTag
  } = useFieldArray({
    control,
    name: 'tags'
  });

  const TAG_OPERATORS_OPTIONS = [
    {
      label: t('Exists'),
      value: '4'
    },
    {
      label: t('Equals'),
      value: '1'
    },
    {
      label: t('Contains'),
      value: '0'
    },
    {
      label: t('Does not exists'),
      value: '5'
    },
    {
      label: t('Does not equals'),
      value: '3'
    },
    {
      label: t('Does not contains'),
      value: '2'
    }
  ];

  const TYPE_OPTIONS = [
    { label: t('SIEM agent'), value: '0' },
    { label: t('SIEM trapper'), value: '2' },
    { label: t('Simple check'), value: '3' },
    { label: t('SIEM internal'), value: '5' },
    { label: t('SIEM agent (active)'), value: '7' },
    { label: t('Web item'), value: '9' },
    { label: t('External check'), value: '10' },
    { label: t('Database monitor'), value: '11' },
    { label: t('IPMI agent'), value: '12' },
    { label: t('SSH agent'), value: '13' },
    { label: t('Telnet agent'), value: '14' },
    { label: t('Calculated'), value: '15' },
    { label: t('JMX agent'), value: '16' },
    { label: t('SNMP trap'), value: '17' },
    { label: t('Dependent item'), value: '18' },
    { label: t('HTTP agent'), value: '19' },
    { label: t('SNMP agent'), value: '20' },
    { label: t('Script'), value: '21' }
  ];

  const VALUE_TYPE_OPTIONS = [
    { label: t('All'), value: '-1' },
    { label: t('Numeric (unsigned)'), value: '3' },
    { label: t('Numeric (float)'), value: '0' },
    { label: t('Character'), value: '1' },
    { label: t('Log'), value: '2' },
    { label: t('Text'), value: '4' }
  ];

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
                    label: t('Enabled'),
                    value: '0'
                  },
                  {
                    label: t('Disabeld'),
                    value: '1'
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Name')} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Key')} required={false}>
          <Controller
            name="key"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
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
        <Form.Item label={t('Hosts')} required={false}>
          <Controller
            name="hostids"
            control={control}
            render={({ field }) => (
              <CustomSelect {...field} options={hostsOptions} mode="multiple" />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Type')} required={false}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={TYPE_OPTIONS} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Type of information')} required={false}>
          <Controller
            name="value_type"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={VALUE_TYPE_OPTIONS} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('History')} required={false}>
          <Controller
            name="history"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Trends')} required={false}>
          <Controller
            name="trends"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Update interval')} required={false}>
          <Controller
            name="delay"
            control={control}
            render={({ field }) => <CustomInput {...field} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Tags')} required={false}>
          <Row gutter={[10, 20]}>
            <Col span={24}>
              <Form.Item required={true}>
                <Controller
                  name={'evaltype'}
                  control={control}
                  render={({ field }) => (
                    <CustomRadioButtons
                      {...field}
                      options={[
                        { label: t('And/Or'), value: '0' },
                        { label: t('Or'), value: '2' }
                      ]}
                    />
                  )}
                />
              </Form.Item>
            </Col>
            {tagFields.map((item, index) => {
              return (
                <React.Fragment key={`${JSON.stringify(item)}`}>
                  <Col span={8}>
                    <Form.Item required={true}>
                      <Controller
                        name={`tags.${index}.tag`}
                        control={control}
                        render={({ field }) => <CustomInput {...field} placeholder={t('Tag')} />}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item required={true}>
                      <Controller
                        name={`tags.${index}.operator`}
                        control={control}
                        render={({ field }) => (
                          <CustomSelect options={TAG_OPERATORS_OPTIONS} {...field} />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item required={true}>
                      <Controller
                        name={`tags.${index}.value`}
                        control={control}
                        render={({ field }) => <CustomInput {...field} placeholder={t('value')} />}
                      />
                    </Form.Item>
                  </Col>
                  {tagFields.length !== 1 && (
                    <Col span={4}>
                      <Flex align="center" style={{ height: '100%' }}>
                        <CustomButton
                          style={{ width: ' 100%' }}
                          danger
                          size="small"
                          onClick={() => removeTag(index)}>
                          {t('Remove')}
                        </CustomButton>
                      </Flex>
                    </Col>
                  )}
                </React.Fragment>
              );
            })}
            <Col span={24}>
              <CustomButton
                type="primary"
                size="small"
                onClick={() => appendTag({ tag: '', value: '', operator: '0' })}>
                {t('Add')}
              </CustomButton>
            </Col>
          </Row>
        </Form.Item>
      </Col>
    </Row>
  );
};

export default FilterForm;
