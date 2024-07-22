import type { SelectProps } from 'antd';
import { Select } from 'antd';
import React from 'react';
import styled from 'styled-components';

export interface CustomSelectProps extends SelectProps {
  // size?: 'small' | 'middle' | 'large';
}

const StyledElelement = styled(Select)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomSelect: React.FC<CustomSelectProps> = ({
  size = 'large',
  placeholder = 'Select',
  ...rest
}) => {
  return (
    <StyledElelement
      size={size}
      allowClear={true}
      autoClearSearchValue={true}
      showSearch={true}
      virtual={false}
      // placement={'topLeft'}
      optionFilterProp="label"
      maxTagCount={'responsive'}
      placeholder={placeholder}
      {...rest}
    />
  );
};

export default CustomSelect;
