import { Col, Flex, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSelect from 'components/form-elements/custom-select/CustomSelect';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import { get } from 'lodash';
import React, { useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatus } from 'utils/helper';
import Conditions from './_components/conditions/Conditions';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const ActionForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors, defaultValues }
  } = useFormContext();

  const generateFormula = (conditions: { formulaid: string }[], evaltype: string) => {
    const formulaIds = conditions?.map((cond) => cond?.formulaid).filter(Boolean);

    if (!formulaIds?.length) return '';

    switch (Number(evaltype)) {
      case 0: // AND/OR (default tartib)
        return formulaIds.join(' or ');

      case 1: // AND (barcha shartlar bajarilishi kerak)
        return formulaIds.join(' and ');

      case 2: // OR (kamida bittasi bajarilishi kerak)
        return formulaIds.join(' or ');

      case 3: // Custom formula (foydalanuvchi belgilagan)
        return '';

      default:
        throw new Error('Invalid evaltype value');
    }
  };

  useEffect(() => {
    const conditions = watch('conditions');
    const evaltype = watch('evaltype');
    const formula = generateFormula(conditions, evaltype);
    setValue('formula', formula);
  }, [watch('evaltype'), watch('conditions')]);

  const formula = watch('formula');
  const conditions = watch('conditions');

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Name', { ns: 'configuration' })}
                {...getValidationStatus(errors, 'name')}
                required={true}>
                <Controller
                  name="name"
                  control={control}
                  render={({ field }) => (
                    <CustomInput
                      {...field}
                      disabled={readOnly}
                      placeholder={t('Name', { ns: 'configuration' })}
                    />
                  )}
                />
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {conditions?.length > 1 && (
          <>
            <Col span={24}>
              <Row gutter={[20, 20]}>
                <Col span={6}>
                  <Form.Item
                    label={t('Type of calculation', { ns: 'configuration' })}
                    {...getValidationStatus(errors, 'evaltype')}
                    required={false}>
                    <Controller
                      name="evaltype"
                      control={control}
                      render={({ field }) => (
                        <CustomSelect
                          {...field}
                          disabled={readOnly}
                          options={[
                            {
                              label: t('And/Or'),
                              value: '0'
                            },
                            {
                              label: t('And'),
                              value: '1'
                            },
                            {
                              label: t('Or'),
                              value: '2'
                            },
                            {
                              label: t('Custom expression'),
                              value: '3'
                            }
                          ]}
                        />
                      )}
                    />
                  </Form.Item>
                </Col>
                {watch('evaltype') == '3' ? (
                  <Col span={6}>
                    <Form.Item
                      label={t('Custom expression', { ns: 'configuration' })}
                      {...getValidationStatus(errors, 'formula')}
                      required={false}>
                      <Controller
                        name="formula"
                        control={control}
                        render={({ field }) => (
                          <CustomInput
                            {...field}
                            disabled={readOnly}
                            placeholder={t('A or (B and C) ...', { ns: 'configuration' })}
                          />
                        )}
                      />
                    </Form.Item>
                  </Col>
                ) : (
                  <Col span={6}>
                    <Form.Item
                      label={t('Formula', { ns: 'configuration' })}
                      {...getValidationStatus(errors, 'formula')}
                      required={false}>
                      {formula}
                    </Form.Item>
                  </Col>
                )}
              </Row>
            </Col>
          </>
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item label={t('Conditions', { ns: 'reports' })} required={false}>
                <Flex vertical gap={'large'}>
                  <Conditions
                    setValue={setValue}
                    defaultData={get(defaultValues, 'conditions', [])}
                  />
                </Flex>
              </Form.Item>
            </Col>
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Enabled', { ns: 'reports' })}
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
        </Col>

        <Col span={24}>
          <Form.Item label={t('At least one operation must exist.')} required={true} />
        </Col>
      </Row>
    </>
  );
};

export default ActionForm;
