import type { CheckboxProps } from 'antd';
import { Checkbox, Form } from 'antd';
import React from 'react';
import { Controller } from 'react-hook-form';

interface Checkbox {
  label: React.ReactNode;
  value: string | number;
  disabled?: boolean;
}

export interface CustomCheckboxProps {
  label?: string;
  control?: any;
  errors?: any;
  name: string;
  wrapperCol?: object;
  labelCol?: object;
  required?: boolean;
  onChange?: CheckboxProps['onChange'];
}

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({
  label = '',
  required = false,
  onChange,
  ...rest
}) => (
  <Form.Item
    label={label}
    labelCol={rest.labelCol}
    wrapperCol={rest.wrapperCol}
    validateStatus={rest.errors[rest.name] ? 'error' : ''}
    help={rest.errors[rest.name]?.message}
    required={required}>
    <Controller
      name={rest.name}
      control={rest.control}
      render={({ field }) => (
        <Checkbox
          {...field}
          {...rest}
          style={{ width: '100%' }}
          onChange={(values) => {
            field.onChange(values);
            if (onChange) onChange(values);
          }}
        />
      )}
    />
  </Form.Item>
);

export default CustomCheckbox;

{
  /* <CustomCheckbox
  label="Custom checkbox"
  name="checkbox"
  control={control}
  errors={errors}
  required={true}
  onChange={handleChange}
/>; */
}
