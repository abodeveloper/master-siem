import React from 'react';
import type { DatePickerProps } from 'antd';
import { DatePicker } from 'antd';
import styled from 'styled-components';
import type { Dayjs } from 'dayjs';

export interface CustomDatePickerProps extends DatePickerProps<Dayjs> {}

const StyledDatePicker = styled(DatePicker)<CustomDatePickerProps>`
  /* Stil qo'shishingiz mumkin, hozircha bo'sh qoldirilgan */
  width: 100%;
`;

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ format = 'YYYY/MM/DD', ...rest }) => {
  return <StyledDatePicker format={format} {...rest} />;
};

export default CustomDatePicker;
