import { Col, Form, Row, Flex, Space } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomPasswordInput from 'components/form-elements/custom-password-input/CustomPasswordInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import { Controller, useFormContext, useFieldArray } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';
import React from 'react';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const MacrosForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const {
    fields: macroFields,
    append: appendMacro,
    remove: removeMacro
  } = useFieldArray({
    control,
    name: 'macros'
  });

  const SHOW_INHERITED_MACROS = [
    {
      label: t('Template macros'),
      value: '0'
    },
    {
      label: t('Inherited and template macros'),
      value: '1'
    }
  ];

  const VALUE_TYPES = [
    {
      label: t('Text'),
      value: '0'
    },
    {
      label: t('Secret text'),
      value: '1'
    },
    {
      label: t('Vault secret'),
      value: '2'
    }
  ];

  return (
    <Flex vertical gap={'20px'}>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Form.Item {...getValidationStatus(errors, 'show_inherited_macros')} required={false}>
            <Controller
              name="show_inherited_macros"
              control={control}
              render={({ field }) => (
                <CustomRadioButtons
                  {...field}
                  options={SHOW_INHERITED_MACROS}
                  disabled={readOnly}
                />
              )}
            />
          </Form.Item>
        </Col>
      </Row>

      {watch('show_inherited_macros') == '0' && (
        <Flex vertical gap={'large'}>
          <Row gutter={[20, 20]}>
            <Col span={6}>{t('Macro')}</Col>
            <Col span={6}>{t('Value')}</Col>
            <Col span={6}>{t('Description')}</Col>
            <Col span={6}>{t('Action')}</Col>
          </Row>
          <Row gutter={[20, 20]}>
            {macroFields.map((item, index) => {
              return (
                <React.Fragment key={`${JSON.stringify(item)}`}>
                  <Col span={6}>
                    <Form.Item
                      {...getValidationStatusForArray(errors, 'macros', index, 'macro')}
                      required={true}>
                      <Controller
                        name={`macros.${index}.macro`}
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            placeholder={t('{$MACRO}', { ns: 'monitoring' })}
                            disabled={readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      {...getValidationStatusForArray(errors, 'macros', index, 'value')}
                      required={true}>
                      <Space.Compact block>
                        {watch(`macros.${index}.type`) === '1' ? (
                          <>
                            <Controller
                              name={`macros.${index}.value`}
                              control={control}
                              render={({ field }) => (
                                <>
                                  <CustomPasswordInput
                                    {...field}
                                    prefix={null}
                                    //@ts-ignore
                                    visibilityToggle={false}
                                    placeholder={t('value', { ns: 'administration' })}
                                    disabled={readOnly}
                                  />
                                </>
                              )}
                            />
                          </>
                        ) : (
                          <>
                            <Controller
                              name={`macros.${index}.value`}
                              control={control}
                              render={({ field }) => (
                                <>
                                  <CustomInput
                                    {...field}
                                    placeholder={t('value', { ns: 'administration' })}
                                    disabled={readOnly}
                                  />
                                </>
                              )}
                            />
                          </>
                        )}
                        <Controller
                          name={`macros.${index}.type`}
                          control={control}
                          render={({ field }) => (
                            <CustomSelect
                              {...field}
                              style={{ width: '160px' }}
                              options={VALUE_TYPES}
                              disabled={readOnly}
                              allowClear={false}
                            />
                          )}
                        />
                      </Space.Compact>
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      {...getValidationStatusForArray(errors, 'macros', index, 'description')}
                      required={true}>
                      <Controller
                        name={`macros.${index}.description`}
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            placeholder={t('description', { ns: 'monitoring' })}
                            disabled={readOnly}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Flex align="center" style={{ height: '100%' }}>
                      <CustomButton
                        danger
                        size="small"
                        onClick={() => removeMacro(index)}
                        disabled={readOnly}>
                        {t('Remove')}
                      </CustomButton>
                    </Flex>
                  </Col>
                </React.Fragment>
              );
            })}
            <Col span={24}>
              <CustomButton
                type="primary"
                size="small"
                onClick={() => appendMacro({ macro: '', value: '', type: '0', description: '' })}
                disabled={readOnly}>
                {t('Add')}
              </CustomButton>
            </Col>
          </Row>
        </Flex>
      )}
    </Flex>
  );
};

export default MacrosForm;
