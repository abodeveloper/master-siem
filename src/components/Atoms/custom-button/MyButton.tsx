import React from 'react';
import { StyledButton } from './MyButton.styles';
import { ButtonProps } from 'antd';

// Define props interface
interface MyButtonProps extends ButtonProps {
  children: React.ReactNode;
}

// Create your component
const MyButton: React.FC<MyButtonProps> = ({ children, ...rest }) => {
  return <StyledButton {...rest}>{children}</StyledButton>;
};

export default MyButton;
