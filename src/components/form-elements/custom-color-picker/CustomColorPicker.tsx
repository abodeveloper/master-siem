import type { ColorPickerProps } from 'antd';
import { ColorPicker } from 'antd';
import React from 'react';
import styled from 'styled-components';

export interface CustomColorPickerProps extends ColorPickerProps {}

const StyledElelement = styled(ColorPicker)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomColorPicker: React.FC<CustomColorPickerProps> = ({ ...rest }) => (
  <StyledElelement showText {...rest} />
);

export default CustomColorPicker;
