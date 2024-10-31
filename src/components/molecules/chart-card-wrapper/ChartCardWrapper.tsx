import { Card, Flex, Skeleton, Typography } from 'antd';
import React from 'react';
import styled from 'styled-components';

const { Title } = Typography;

const Styled = styled(Card)`
  height: 100%;
  border-radius: 12px;
  .title {
    font-size: 14px;
    color: ${(props) => props.theme.colors.textBasePrimary};
    margin: 0;
  }
  .icon {
    width: 24px;
    height: 24px;
    color: ${(props) => props.theme.colors.colorPrimary};
  }
`;

interface PropsInterface {
  loading?: boolean;
  icon?: React.ReactNode;
  title?: React.ReactNode;
  children?: React.ReactNode;
}

const ChartCardWrapper: React.FC<PropsInterface> = ({
  title,
  icon,
  loading = false,
  children,
  ...rest
}) => {
  return (
    <Styled {...rest}>
      <Flex vertical gap={20}>
        <Flex gap={8} align="center">
          {icon && icon}
          <Title className="title">
            {loading ? (
              <Skeleton.Input active size="default" className="title" style={{ width: '250px' }} />
            ) : (
              title
            )}
          </Title>
        </Flex>

        {loading ? (
          <Skeleton.Input
            active
            size="large"
            className="title"
            style={{ height: '300px', width: '100%' }}
          />
        ) : (
          children
        )}
      </Flex>
    </Styled>
  );
};

export default ChartCardWrapper;
