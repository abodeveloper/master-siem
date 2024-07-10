import { Input, InputProps, InputRef } from 'antd';
import styled from 'styled-components';
import React from 'react';

export interface CustomInputProps extends InputProps {
  placeholder?: string | undefined | any;
}

const StyledElement = styled(Input)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomInput = React.forwardRef<InputRef, CustomInputProps>(({ size = 'large', ...rest }, ref) => {
    return <StyledElement size={size} {...rest} ref={ref} />;
  }
);

export default CustomInput;
