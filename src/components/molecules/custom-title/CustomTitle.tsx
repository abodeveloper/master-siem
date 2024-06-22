import React from 'react';
import styled from 'styled-components';

const StyledTitle = styled.h1`
  color: ${(props) => props.theme.colors.textBasePrimary};
  font-size: 24px;
  font-style: normal;
  font-weight: 600;
  line-height: 32px;
  letter-spacing: -0.336px;
  margin: 0;
`;

// Define props interface
interface CustomTitleProps {
  children?: React.ReactNode;
}

// Create your component
const CustomTitle: React.FC<CustomTitleProps> = ({ children, ...rest }) => {
  return <StyledTitle {...rest}>{children}</StyledTitle>;
};

export default CustomTitle;
