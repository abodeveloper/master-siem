import { Col, Flex, Form, Row } from 'antd';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import CustomSwitch from 'components/form-elements/custom-switch/CustomSwitch';
import { get } from 'lodash';
import React from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { getValidationStatus } from 'utils/helper';
import Operations from './_components/operations/Operations';
import RecoveryOperations from './_components/operations/RecoveryOperations';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const OperationsForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();
  const { eventsource } = useParams();

  const {
    control,
    setValue,
    formState: { errors, defaultValues }
  } = useFormContext();

  return (
    <>
      <Row gutter={[20, 20]}>
        {(eventsource == '0' || eventsource == '3') && (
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
        )}

        <Col span={24}>
          <Row gutter={[20, 20]}>
            <Col span={12}>
              <Form.Item
                label={t('Operations', { ns: 'reports' })}
                {...getValidationStatus(errors, 'operations')}
                required={true}>
                <Flex vertical gap={'large'}>
                  <Operations
                    setValue={setValue}
                    defaultData={get(defaultValues, 'operations', [])}
                  />
                </Flex>
              </Form.Item>
            </Col>
          </Row>
        </Col>

        {(eventsource == '0' || eventsource == '3') && (
          <Col span={24}>
            <Row gutter={[20, 20]}>
              <Col span={12}>
                <Form.Item
                  label={t('Recovery operations', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'recovery_operations')}
                  required={false}>
                  <Flex vertical gap={'large'}>
                    <RecoveryOperations
                      setValue={setValue}
                      defaultData={get(defaultValues, 'recovery_operations', [])}
                    />
                  </Flex>
                </Form.Item>
              </Col>
            </Row>
          </Col>
        )}

        {eventsource == '0' && (
          <Col span={24}>
            <Row gutter={[20, 20]}>
              <Col span={12}>
                <Form.Item
                  label={t('Update operations', { ns: 'reports' })}
                  {...getValidationStatus(errors, 'update_operations')}
                  required={false}>
                  <Flex vertical gap={'large'}>
                    <RecoveryOperations
                      setValue={setValue}
                      defaultData={get(defaultValues, 'update_operations', [])}
                    />
                  </Flex>
                </Form.Item>
              </Col>
            </Row>
          </Col>
        )}

        {eventsource == '0' && (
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
        )}

        <Col span={24}>
          <Form.Item label={t('At least one operation must exist.')} required={true} />
        </Col>
      </Row>
    </>
  );
};

export default OperationsForm;
