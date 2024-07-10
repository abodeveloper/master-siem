import { Radio, RadioGroupProps } from 'antd';
import React from 'react';
import styled from 'styled-components';

export interface CustomRadioButtonsProps extends RadioGroupProps {}

const StyledElelement = styled(Radio.Group)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomRadioButtons: React.FC<CustomRadioButtonsProps> = ({
  size = 'large',
  optionType = 'button',
  options,
  ...rest
}) => (
  <StyledElelement
    buttonStyle="solid"
    size={size}
    optionType={optionType}
    options={options}
    {...rest}
  />
);

export default CustomRadioButtons;
