import { Col, Flex, Form, Row } from 'antd';
import CustomButton from 'components/atoms/custom-button/CustomButton';
import CustomInput from 'components/form-elements/custom-input/CustomInput';
import React from 'react';
import { Controller, useFieldArray, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { getValidationStatusForArray } from 'utils/helper';

// Define props interface
interface Props {
  readOnly?: boolean;
}

const TagsForm: React.FC<Props> = ({ readOnly }) => {
  const { t } = useTranslation();

  const {
    control,
    setValue,
    getValues,
    watch,
    formState: { errors }
  } = useFormContext();

  const {
    fields: tagFields,
    append: appendTag,
    remove: removeTag
  } = useFieldArray({
    control,
    name: 'tags'
  });

  return (
    <>
      <Row gutter={[20, 20]}>
        <Col span={16}>
          <Flex vertical gap={'large'}>
            <Row gutter={[20, 20]}>
              <Col span={8}>{t('Name')}</Col>
              <Col span={8}>{t('Value')}</Col>
              <Col span={8}>{t('Action')}</Col>
            </Row>
            <Row gutter={[20, 20]}>
              {tagFields.map((item, index) => {
                return (
                  <React.Fragment key={`${JSON.stringify(item)}`}>
                    <Col span={8}>
                      <Form.Item
                        {...getValidationStatusForArray(errors, 'tags', index, 'tag')}
                        required={true}>
                        <Controller
                          name={`tags.${index}.tag`}
                          control={control}
                          render={({ field }) => (
                            <CustomInput
                              {...field}
                              placeholder={t('tag', { ns: 'monitoring' })}
                              disabled={readOnly}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Form.Item
                        {...getValidationStatusForArray(errors, 'tags', index, 'value')}
                        required={true}>
                        <Controller
                          name={`tags.${index}.value`}
                          control={control}
                          render={({ field }) => (
                            <CustomInput
                              {...field}
                              placeholder={t('value', { ns: 'monitoring' })}
                              disabled={readOnly}
                            />
                          )}
                        />
                      </Form.Item>
                    </Col>
                    <Col span={8}>
                      <Flex align="center" style={{ height: '100%' }}>
                        <CustomButton
                          danger
                          size="small"
                          onClick={() => removeTag(index)}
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
                  onClick={() => appendTag({ tag: '', value: '' })}
                  disabled={readOnly}>
                  {t('Add')}
                </CustomButton>
              </Col>
            </Row>
          </Flex>
        </Col>
      </Row>
    </>
  );
};

export default TagsForm;
