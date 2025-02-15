import { Col, Flex, Form, Row } from 'antd';
import { HostGroupMethods, TemplateMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomCheckboxGroup from 'components/form-elements/custom-checkbox-group/CustomCheckboxGroup';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelectWithFilter from 'components/form-elements/custom-select-with-filter/CustomSelectWithFilter';
import CustomSelectWithCheckModal from 'components/form-elements/custom-select-wtih-check-modal/CustomSelectWithCheckModal';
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
    params: { output: ['name', 'groupid'] },
    options: { label: 'name', value: 'groupid' }
  });

  const { options: templatesOptions } = useOptions({
    method: TemplateMethods.templateGet,
    params: { output: ['name', 'templateid'], selectGroups: ['name', 'groupid'] },
    options: { label: 'name', value: 'templateid' }
  });

  const SEVERITY_OPTIONS = useSeverity();

  const INTERFACES_TYPES = [
    {
      label: t('Agent', { ns: 'monitoring' }),
      value: '1'
    },
    {
      label: t('SNMP', { ns: 'monitoring' }),
      value: '2'
    },
    {
      label: t('IPMI', { ns: 'monitoring' }),
      value: '3'
    },
    {
      label: t('JMX', { ns: 'monitoring' }),
      value: '4'
    }
  ];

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

  return (
    <Row gutter={[16, 16]}>
      <Col span={24}>
        <Form.Item label={t('Status', { ns: 'monitoring' })} required={false}>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <CustomRadioButtons
                {...field}
                options={[
                  {
                    label: t('Any', { ns: 'monitoring' }),
                    value: '-1'
                  },
                  {
                    label: t('Enabled', { ns: 'monitoring' }),
                    value: '0'
                  },
                  {
                    label: t('Disabled', { ns: 'monitoring' }),
                    value: '1'
                  }
                ]}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Name', { ns: 'monitoring' })} required={false}>
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('Name', { ns: 'monitoring' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('IP', { ns: 'monitoring' })} required={false}>
          <Controller
            name="ip"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('IP', { ns: 'monitoring' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('DNS', { ns: 'monitoring' })} required={false}>
          <Controller
            name="dns"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('DNS', { ns: 'monitoring' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={12}>
        <Form.Item label={t('Port', { ns: 'monitoring' })} required={false}>
          <Controller
            name="port"
            control={control}
            render={({ field }) => (
              <CustomInput {...field} placeholder={t('Port', { ns: 'monitoring' })} />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Host groups', { ns: 'monitoring' })} required={false}>
          <Controller
            name="groupids"
            control={control}
            render={({ field }) => (
              <CustomSelectWithCheckModal
                {...field}
                label={t('Host groups', { ns: 'monitoring' })}
                options={hostGroupsOptions}
                mode="multiple"
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Templates', { ns: 'monitoring' })} required={false}>
          <Controller
            name="templateids"
            control={control}
            render={({ field }) => (
              <CustomSelectWithFilter
                {...field}
                options={templatesOptions}
                label={t('Templates', { ns: 'monitoring' })}
                mode="multiple"
                filter={{
                  filterName: t('Host groups'),
                  filterOptions: hostGroupsOptions || [],
                  filterDataName: 'groups',
                  filterValueName: 'groupid',
                  multiple: false
                }}
              />
            )}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Interface type', { ns: 'monitoring' })} required={false}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => <CustomSelect {...field} options={INTERFACES_TYPES} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Severity', { ns: 'monitoring' })} required={false}>
          <Controller
            name="severities"
            control={control}
            render={({ field }) => <CustomCheckboxGroup {...field} options={SEVERITY_OPTIONS} />}
          />
        </Form.Item>
      </Col>
      <Col span={24}>
        <Form.Item label={t('Tags', { ns: 'monitoring' })} required={false}>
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
                        render={({ field }) => (
                          <CustomInput {...field} placeholder={t('Tag', { ns: 'monitoring' })} />
                        )}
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
                        render={({ field }) => (
                          <CustomInput {...field} placeholder={t('value', { ns: 'monitoring' })} />
                        )}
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
