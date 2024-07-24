import type { RadioProps } from 'antd';
import { Radio } from 'antd';
import React from 'react';
import styled from 'styled-components';

export interface CustomRadioProps extends RadioProps {}

const StyledElelement = styled(Radio)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomRadio: React.FC<CustomRadioProps> = ({ ...rest }) => <StyledElelement {...rest} />;

export default CustomRadio;
