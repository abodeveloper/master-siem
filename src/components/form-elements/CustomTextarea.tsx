import { Form, Input } from 'antd';
import { Controller } from 'react-hook-form';

const { TextArea } = Input;

export interface CustomTeaxtareaProps {
  label?: string;
  control?: any;
  errors?: any;
  name: string;
  placeholder?: string;
  wrapperCol?: object;
  labelCol?: object;
  required?: boolean;
}

const CustomTextarea: React.FC<CustomTeaxtareaProps> = ({
  label = '',
  required = true,
  ...rest
}) => {
  return (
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
          <TextArea
            {...field}
            {...rest}
            allowClear
            style={{ minHeight: '150px' }}
            required={required}
            className={rest.errors[rest.name] ? 'error' : ''}
          />
        )}
      />
    </Form.Item>
  );
};

export default CustomTextarea;

// <CustomTextarea
//   label="Desc"
//   name="desc"
//   control={control}
//   errors={errors}
//   placeholder="Enter your desc"
//   required={true}
// />;
