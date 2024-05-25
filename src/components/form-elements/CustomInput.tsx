import { Form, Input } from 'antd';
import { ReactNode } from 'react';
import { Controller } from 'react-hook-form';

export interface CustomInputProps {
  size?: 'small' | 'middle' | 'large';
  label?: string;
  control?: any;
  errors?: any;
  name: string;
  placeholder?: string;
  type?: string;
  wrapperCol?: object;
  labelCol?: object;
  suffix?: ReactNode;
  prefix?: ReactNode;
  required?: boolean;
  onChange?: (value: string) => void;
}

const CustomInput: React.FC<CustomInputProps> = ({
  label = '',
  type = 'text',
  size = 'large',
  placeholder = '',
  required = false,
  onChange,
  ...rest
}) => {
  return (
    <Form.Item
      label={label}
      labelCol={rest.labelCol}
      wrapperCol={rest.wrapperCol}
      validateStatus={rest.errors[rest.name] ? 'error' : ''}
      help={rest.errors[rest.name]?.message}
      // style={{ margin: 0 }}
      required={required}>
      <Controller
        name={rest.name}
        control={rest.control}
        render={({ field }) => (
          <>
            {type === 'password' ? (
              <Input.Password
                {...field}
                {...rest}
                size={size}
                type={type}
                placeholder={placeholder}
                className={rest.errors[rest.name] ? 'error' : ''}
                onChange={(e) => {
                  field.onChange(e.target.value);
                  if (onChange) onChange(e.target.value);
                }}
              />
            ) : (
              <Input
                {...field}
                {...rest}
                size={size}
                type={type}
                placeholder={placeholder}
                className={rest.errors[rest.name] ? 'error' : ''}
                onChange={(e) => {
                  field.onChange(e.target.value);
                  if (onChange) onChange(e.target.value);
                }}
              />
            )}
          </>
        )}
      />
    </Form.Item>
  );
};

export default CustomInput;
