import type { SelectProps } from 'antd';
import { Form, Select } from 'antd';
import React from 'react';
import { Controller } from 'react-hook-form';

export interface CustomAutoCompleteProps {
  size?: 'small' | 'middle' | 'large';
  mode?: 'multiple' | 'tags';
  showSearch?: boolean;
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

const CustomAutoComplete: React.FC<CustomAutoCompleteProps> = ({
  label = '',
  size = 'large',
  showSearch = true,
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
          allowClear={true}
          autoClearSearchValue={true}
          placeholder={placeholder}
          style={{ width: '100%' }}
          virtual={false}
          placement={'topLeft'}
          showSearch={showSearch}
          optionFilterProp="label"
          onChange={(values, option) => {
            field.onChange(values);
            if (onChange) onChange(values, option);
          }}
          //   status={rest.errors[rest.name] ? 'error' : ''}
          //   menuItemSelectedIcon={<>Icon</>}
          //   notFoundContent={<>Not found</>}

          options={options}
        />
      )}
    />
  </Form.Item>
);

export default CustomAutoComplete;

// {
//   <CustomAutoComplete
//     mode={'multiple'}
//     options={[
//       { label: 'Abbos', value: 1 },
//       { label: 'Shaxboz', value: 2 },
//       { label: 'Sherzod', value: 3 }
//     ]}
//     label="Type"
//     name="type"
//     control={control}
//     errors={errors}
//     required={true}
//     onChange={handleChange}
//   />;
// }
