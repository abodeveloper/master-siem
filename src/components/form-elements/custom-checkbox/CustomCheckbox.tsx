import type { CheckboxProps } from 'antd';
import { Checkbox } from 'antd';
import React from 'react';
import styled from 'styled-components';

export interface CustomCheckboxProps extends CheckboxProps {
  // size?: 'small' | 'middle' | 'large';
}

const StyledElelement = styled(Checkbox)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomCheckbox: React.FC<CustomCheckboxProps> = ({ ...rest }) => (
  <StyledElelement style={{ width: '100%' }} {...rest} />
);

export default CustomCheckbox;
