import { Col, Flex, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import CustomTextarea from 'components/form-elements/custom-textarea/CustomTextarea';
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

const OperationsForm: React.FC<Props> = ({ readOnly }) => {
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
                label={t('Default operation step duration', { ns: 'configuration' })}
                {...getValidationStatus(errors, 'esc_period')}
                required={true}>
                <Controller
                  name="esc_period"
                  control={control}
                  render={({ field }) => <CustomInput {...field} disabled={readOnly} />}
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
            <Col span={12}>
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
          </Row>
        </Col>

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={6}>
              <Form.Item
                label={t('Pause operations for suppressed problems', { ns: 'reports' })}
                {...getValidationStatus(errors, 'pause_suppressed')}
                required={false}>
                <Controller
                  name="pause_suppressed"
                  control={control}
                  render={({ field }) => <CustomSwitch {...field} disabled={readOnly} />}
                />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item
                label={t('Notify about canceled escalations', { ns: 'reports' })}
                {...getValidationStatus(errors, 'notify_if_canceled')}
                required={false}>
                <Controller
                  name="notify_if_canceled"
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

export default OperationsForm;
