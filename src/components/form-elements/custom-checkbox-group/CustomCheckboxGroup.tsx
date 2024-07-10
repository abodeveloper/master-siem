import { Checkbox, Col, Row } from 'antd';
import type { CheckboxGroupProps } from 'antd/lib/checkbox';
import React from 'react';
import styled from 'styled-components';

export interface CustomCheckboxGroupProps extends CheckboxGroupProps {}

const StyledElelement = styled(Checkbox.Group)`
  // Stil qoshishingiz mumkin, hozircha bo'sh qoldirilgan
`;

const CustomCheckboxGroup: React.FC<CustomCheckboxGroupProps> = ({ options, ...rest }) => (
  <>
    <StyledElelement style={{ width: '100%' }} {...rest}>
      <Row>
        {options?.map((option: any) => (
          <Col key={option.value} span={8}>
            <Checkbox value={option.value} {...option}>
              {option.label}
            </Checkbox>
          </Col>
        ))}
      </Row>
    </StyledElelement>
  </>
);

export default CustomCheckboxGroup;
