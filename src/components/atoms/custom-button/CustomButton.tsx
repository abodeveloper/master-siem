import React from 'react';
import { StyledButton } from './CustomButton.styles';
import { ButtonProps } from 'antd';

// Define props interface
interface MyButtonProps extends ButtonProps {
  children?: React.ReactNode;
}

// Create your component
const CustomButton: React.FC<MyButtonProps> = ({ children, ...rest }) => {
  return <StyledButton {...rest}>{children}</StyledButton>;
};

export default CustomButton;
