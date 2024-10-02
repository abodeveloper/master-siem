import { InputNumber, InputNumberProps, InputRef } from 'antd';
import React from 'react';
import styled from 'styled-components';

export interface CustomInputProps extends InputNumberProps {
  placeholder?: string | undefined | any;
}

const StyledElement = styled(InputNumber)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomInputNumber = React.forwardRef<InputRef, CustomInputProps>(
  ({ size = 'large', ...rest }, ref) => {
    return <StyledElement size={size} {...rest} ref={ref} style={{ width: '100%' }} />;
  }
);

export default CustomInputNumber;
