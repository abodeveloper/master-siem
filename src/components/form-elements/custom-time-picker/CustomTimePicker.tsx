import type { TimePickerProps } from 'antd';
import { TimePicker } from 'antd';
import React from 'react';
import styled from 'styled-components';

export interface CustomTimePickerProps extends TimePickerProps {}

const Styled = styled(TimePicker)<TimePickerProps>`
  /* Stil qo'shishingiz mumkin, hozircha bo'sh qoldirilgan */
`;

const CustomTimePicker: React.FC<CustomTimePickerProps> = ({ format = 'HH:mm', ...rest }) => {
  return <Styled format={format} {...rest} />;
};

export default CustomTimePicker;
