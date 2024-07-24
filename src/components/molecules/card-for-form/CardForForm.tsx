import { Card } from 'antd';
import React from 'react';
import styled from 'styled-components';

const Styled = styled(Card)`
  .ant-card-body {
    padding: 20px;
  }
`;

interface Props {
  children?: React.ReactNode;
}

// Create your component
const CardForForm: React.FC<Props> = ({ children, ...rest }) => {
  return <Styled {...rest}>{children}</Styled>;
};

export default CardForForm;
