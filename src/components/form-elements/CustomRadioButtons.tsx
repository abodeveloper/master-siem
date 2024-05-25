import React from 'react';
import { Radio, Form } from 'antd';
import { Controller } from 'react-hook-form';

interface RadioOption {
  label: React.ReactNode;
  value: string | number;
  disabled?: boolean;
}

export interface CustomRadioButtonsProps {
  size?: 'small' | 'middle' | 'large';
  optionType?: 'default' | 'button';
  options: string[] | number[] | RadioOption[] | any;
  label?: string;
  control?: any;
  errors?: any;
  name: string;
  wrapperCol?: object;
  labelCol?: object;
  required?: boolean;
  onChange?: (value: any) => void;
}

const CustomRadioButtons: React.FC<CustomRadioButtonsProps> = ({
  label = '',
  size = 'large',
  required = false,
  optionType = 'button',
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
      name={rest.name}
      control={rest.control}
      render={({ field }) => (
        <Radio.Group
          {...field}
          buttonStyle="solid"
          size={size}
          optionType={optionType}
          options={options}
          onChange={(e) => {
            field.onChange(e);
            if (onChange) onChange(e.target.value);
          }}
        />
      )}
    />
  </Form.Item>
);

export default CustomRadioButtons;

{
  /* <CustomRadioButtons
  options={radionOptions}
  label="Type"
  name="type"
  control={control}
  errors={errors}
  required={true}
/>; */
}
