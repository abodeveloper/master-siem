import React from 'react';
import { Form } from 'antd';
import { Controller } from 'react-hook-form';
import { Checkbox, Row, Col } from 'antd';
import type { GetProp } from 'antd';

interface CheckboxOption {
  label: React.ReactNode;
  value: string | number;
  disabled?: boolean;
}

export interface CustomCheckboxGroupProps {
  options: string[] | number[] | CheckboxOption[];
  label?: string;
  control?: any;
  errors?: any;
  name: string;
  wrapperCol?: object;
  labelCol?: object;
  required?: boolean;
  onChange?: GetProp<typeof Checkbox.Group, 'onChange'>;
}

const CustomCheckboxGroup: React.FC<CustomCheckboxGroupProps> = ({
  label = '',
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
      name={rest.name}
      control={rest.control}
      render={({ field }) => (
        <Checkbox.Group
          {...field}
          {...rest}
          style={{ width: '100%' }}
          onChange={(values) => {
            field.onChange(values);
            if (onChange) onChange(values);
          }}>
          <Row>
            {options?.map((option: any) => (
              <Col key={option.value} span={8}>
                <Checkbox value={option.value} {...option}>
                  {option.label}
                </Checkbox>
              </Col>
            ))}
          </Row>
        </Checkbox.Group>
      )}
    />
  </Form.Item>
);

export default CustomCheckboxGroup;

{
  /* <CustomCheckboxGroup
  options={[
    { label: 'Abbos', value: 1 },
    { label: 'Shaxboz', value: 2 },
    { label: 'Sherzod', value: 3 }
  ]}
  label="Type"
  name="type"
  control={control}
  errors={errors}
  required={true}
/>; */
}
