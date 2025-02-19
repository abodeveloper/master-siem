import { Col, Flex, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import { get } from 'lodash';
import React from 'react';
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

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item label={t('Conditions', { ns: 'reports' })} required={true}>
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
