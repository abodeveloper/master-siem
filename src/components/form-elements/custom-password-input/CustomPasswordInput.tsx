import { LockFilled } from '@ant-design/icons';
import { Input, InputProps, InputRef } from 'antd';
import styled from 'styled-components';
import React from 'react';

export interface CustomInputProps extends InputProps {
  placeholder?: string | undefined | any;
}

const StyledElelement = styled(Input.Password)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomPasswordInput = React.forwardRef<InputRef, CustomInputProps>(
  ({ size = 'large', ...rest }, ref) => {
    return <StyledElelement size={size} prefix={<LockFilled />} ref={ref} {...rest} />;
  }
);

export default CustomPasswordInput;
