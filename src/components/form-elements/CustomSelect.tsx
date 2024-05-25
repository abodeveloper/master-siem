import type { SelectProps } from 'antd';
import { Form, Select } from 'antd';
import React from 'react';
import { Controller } from 'react-hook-form';

export interface CustomSelectProps {
  size?: 'small' | 'middle' | 'large';
  options: SelectProps['options'];
  label?: string;
  control?: any;
  errors?: any;
  name: string;
  wrapperCol?: object;
  labelCol?: object;
  placeholder?: string;
  required?: boolean;
  onChange?: any;
}

const CustomSelect: React.FC<CustomSelectProps> = ({
  label = '',
  size = 'large',
  placeholder = 'Select',
  required = false,
  options,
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
      {...rest}
      name={rest.name}
      control={rest.control}
      render={({ field }) => (
        <Select
          {...field}
          {...rest}
          size={size}
          placeholder={placeholder}
          style={{ width: '100%' }}
          onChange={(values, option) => {
            field.onChange(values);
            if (onChange) onChange(values, option);
          }}
          options={options}
        />
      )}
    />
  </Form.Item>
);

export default CustomSelect;
