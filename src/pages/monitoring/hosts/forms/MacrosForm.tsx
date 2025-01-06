import { Col, Flex, Form, Row, Space } from 'antd';
import { UserMacrosMethods } from 'api/Methods';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomPasswordInput from 'components/form-elements/custom-password-input/CustomPasswordInput';
import CustomRadioButtons from 'components/form-elements/custom-radio-buttons/CustomRadioButtons';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import useOptions from 'hooks/api/useOptions';
import React, { useState } from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus, getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const MacrosForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const { data: userMacrosData } = useOptions({
    method: UserMacrosMethods.userMacroGet,
    params: {
      output: 'extend',
      globalmacro: true
    }
  });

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
      label: t('Host macros'),
      value: '0'
    },
    {
      label: t('Inherited and host macros'),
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

  const [editableMacros, setEditableMacros] = useState<{ [key: number]: boolean }>({});

  const toggleEditMacro = (index: number) => {
    setEditableMacros((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleRemoveMacro = (index: number, isGlobalMacro: boolean) => {
    if (isGlobalMacro) {
      toggleEditMacro(index); // Disable edit mode
    } else {
      removeMacro(index); // Remove non-global macro
    }
  };

  // useEffect(() => {
  //   setValue('macros', userMacrosData);
  // }, [userMacrosData]);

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
              const isGlobalMacro = userMacrosData.some((field) => field.macro === item.macro);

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
                            disabled={isGlobalMacro}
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

      {watch('show_inherited_macros') == '1' && (
        <Flex vertical gap={'large'}>
          <Row gutter={[20, 20]}>
            <Col span={6}>{t('Macro')}</Col>
            <Col span={6}>{t('Effective value')}</Col>
            <Col span={6}>{t('Description')}</Col>
            <Col span={6}>{t('Action')}</Col>
          </Row>
          <Row gutter={[20, 20]}>
            {userMacrosData.map((item, index) => {
              const macroIndex = macroFields.findIndex((field) => field.macro == item.macro);

              const disabledInput = macroIndex == -1;

              return (
                <React.Fragment key={`${JSON.stringify(item)}`}>
                  <Col span={6}>
                    <Form.Item
                      {...getValidationStatusForArray(errors, 'macros', macroIndex, 'macro')}
                      required={true}>
                      <Controller
                        name={`macros.${macroIndex}.macro`}
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            placeholder={t('{$MACRO}', { ns: 'monitoring' })}
                            disabled={true}
                            defaultValue={item.macro}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      {...getValidationStatusForArray(errors, 'macros', macroIndex, 'value')}
                      required={true}>
                      <Space.Compact block>
                        {watch(`macros.${macroIndex}.type`) == '1' ? (
                          <>
                            <Controller
                              name={`macros.${macroIndex}.value`}
                              control={control}
                              render={({ field }) => (
                                <>
                                  <CustomPasswordInput
                                    {...field}
                                    prefix={null}
                                    //@ts-ignore
                                    visibilityToggle={false}
                                    placeholder={t('value', { ns: 'administration' })}
                                    disabled={disabledInput}
                                    defaultValue={item.value}
                                  />
                                </>
                              )}
                            />
                          </>
                        ) : (
                          <>
                            <Controller
                              name={`macros.${macroIndex}.value`}
                              control={control}
                              render={({ field }) => (
                                <>
                                  <CustomInput
                                    {...field}
                                    placeholder={t('value', { ns: 'administration' })}
                                    disabled={disabledInput}
                                    defaultValue={item.value}
                                  />
                                </>
                              )}
                            />
                          </>
                        )}
                        <Controller
                          name={`macros.${macroIndex}.type`}
                          control={control}
                          render={({ field }) => (
                            <CustomSelect
                              {...field}
                              style={{ width: '160px' }}
                              options={VALUE_TYPES}
                              disabled={disabledInput}
                              allowClear={false}
                              defaultValue={item.type}
                            />
                          )}
                        />
                      </Space.Compact>
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Form.Item
                      {...getValidationStatusForArray(errors, 'macros', macroIndex, 'description')}
                      required={true}>
                      <Controller
                        name={`macros.${macroIndex}.description`}
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            placeholder={t('description', { ns: 'monitoring' })}
                            disabled={disabledInput}
                            defaultValue={item.description}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={6}>
                    <Flex align="center" style={{ height: '100%' }}>
                      {macroIndex == -1 ? (
                        <CustomButton
                          size="small"
                          onClick={() =>
                            appendMacro({
                              macro: item.macro,
                              value: item.value,
                              description: item.description,
                              type: item.type
                            })
                          }
                          disabled={readOnly}>
                          {t('Change')}
                        </CustomButton>
                      ) : (
                        <CustomButton
                          danger
                          size="small"
                          onClick={() => removeMacro(macroIndex)}
                          disabled={readOnly}>
                          {t('Remove')}
                        </CustomButton>
                      )}
                    </Flex>
                  </Col>
                </React.Fragment>
              );
            })}

            {macroFields.map((item, index) => {
              const isGlobalMacro = userMacrosData.some((field) => field.macro === item.macro);

              if (isGlobalMacro) return null;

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
                            disabled={isGlobalMacro}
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
