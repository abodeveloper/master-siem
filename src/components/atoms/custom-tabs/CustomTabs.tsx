import { Tabs } from 'antd';
import React from 'react';
import styled from 'styled-components';

const Styled = styled(Tabs)`
  .ant-tabs-nav {
    margin-bottom: 32px;
  }
`;

// Define props interface
interface CustomTabsProps {
  activeKey?: string;
  onChange?: any;
  children?: React.ReactNode;
}

// Create your component
const CustomTabs: React.FC<CustomTabsProps> = ({ children, ...rest }) => {
  return <Styled {...rest}>{children}</Styled>;
};

export default CustomTabs;
