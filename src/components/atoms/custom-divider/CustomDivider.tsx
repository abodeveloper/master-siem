import { Divider, DividerProps } from 'antd';
import React from 'react';
import styled from 'styled-components';

const StyledDivider = styled(Divider)``;

// Define props interface
interface Props extends DividerProps {
  children?: React.ReactNode;
}

// Create your component
const CustomDivider: React.FC<Props> = ({ children, ...rest }) => {
  return <StyledDivider {...rest}>{children}</StyledDivider>;
};

export default CustomDivider;
