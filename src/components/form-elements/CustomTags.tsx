import { Button, Form, Space } from 'antd';
import { Controller, useFieldArray } from 'react-hook-form';
import CustomInput from './CustomInput';
import { useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import CustomSelect from './CustomSelect';

export interface CustomTagsProps {
  label?: string;
  control: any;
  errors: any;
  name: string;
  wrapperCol?: object;
  labelCol?: object;
  required?: boolean;
  onChange?: (value: string) => void;
}

const CustomTags: React.FC<CustomTagsProps> = ({
  label = '',
  control,
  errors,
  required = false,
  onChange,
  ...rest
}) => {
  const { t } = useTranslation();

  const {
    fields,
    append,
    remove
  } = useFieldArray({
    control,
    name: rest.name
  });

  const TAGS_OPERATOR_TYPE = [
    {
      value: 1,
      label: t('Exist')
    },
    {
      value: 0,
      label: t('Equals')
    },
    {
      value: 2,
      label: t('Contains')
    },
    {
      value: 6,
      label: t('Does not exist')
    },
    {
      value: 5,
      label: t('Does not equal')
    },
    {
      value: 4,
      label: t('Does not contain')
    }
  ];

  return (
    <Form.Item
      label={label}
      labelCol={rest.labelCol}
      wrapperCol={rest.wrapperCol}
      validateStatus={errors[rest.name] ? 'error' : ''}
      help={errors[rest.name]?.message}
      required={required}>
      <Controller
        name={rest.name}
        control={control}
        render={({ field }) => (
          <>
            {fields.map((item, index) => (
              <Space.Compact block key={index}>
                <CustomInput
                  name={`tags.${index}.tag`}
                  control={control}
                  errors={errors}
                  placeholder="Tag"
                  type="text"
                  required={true}
                />
                <div style={{ width: '180px' }}>
                  <CustomSelect
                    options={TAGS_OPERATOR_TYPE}
                    name={`tags.${index}.operator`}
                    control={control}
                    errors={errors}
                    required={false}
                  />
                </div>
                <CustomInput
                  label=""
                  name={`tags.${index}.value`}
                  control={control}
                  errors={errors}
                  placeholder="Value"
                  type="text"
                  required={false}
                />
                <Button
                  size="large"
                  type="primary"
                  danger
                  htmlType="button"
                  onClick={() => remove(index)}>
                  Remove
                </Button>
              </Space.Compact>
            ))}
            <Button
              size="large"
              type="primary"
              htmlType="button"
              onClick={() => append({ tag: '', value: '' })}>
              Add
            </Button>
          </>
        )}
      />
    </Form.Item>
  );
};

export default CustomTags;
