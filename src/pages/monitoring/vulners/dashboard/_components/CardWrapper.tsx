import { Card, Flex, Skeleton, Typography } from 'antd';
import React from 'react';
import styled from 'styled-components';

const { Title, Text } = Typography;

const Styled = styled(Card)`
  height: 100%;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.borderActionNormal};
  .ant-card-body {
    padding: 18px;
    display: flex;
    flex-direction: column;
    height: 100%;
  }
  .title {
    font-size: 20px;
    line-height: 28px;
    color: ${(props) => props.theme.colors.textBasePrimary};
    margin: 0;
  }
  .description {
    font-size: 14px;
    line-height: 20px;
    color: ${(props) => props.theme.colors.textBaseSecondary};
  }
`;

interface PropsInterface {
  loading?: boolean;
  icon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

const CardWrapper: React.FC<PropsInterface> = ({
  title,
  description,
  icon,
  loading = false,
  children,
  ...rest
}) => {
  return (
    <Styled {...rest}>
      <Flex vertical gap={24} style={{ flex: 1, height: '100%' }}>
        <Flex gap={10} vertical>
          <Title className="title">
            {loading ? (
              <Skeleton.Input
                active
                size="default"
                block
                className="title"
                style={{ width: '25%' }}
              />
            ) : (
              title
            )}
          </Title>
          <Text className="description">
            {loading ? (
              <Skeleton.Input
                active
                size="default"
                block
                className="title"
                style={{ width: '50%' }}
              />
            ) : (
              description
            )}
          </Text>
        </Flex>
        <div style={{ flex: 1, display: 'flex' }}>
          {loading ? (
            <Skeleton.Input
              active
              block
              size="large"
              className="title"
              style={{ flex: 1, minHeight: '300px', height: '100%', width: '100%' }}
            />
          ) : (
            <div style={{ flex: 1 }}>{children}</div>
          )}
        </div>
      </Flex>
    </Styled>
  );
};

export default CardWrapper;
