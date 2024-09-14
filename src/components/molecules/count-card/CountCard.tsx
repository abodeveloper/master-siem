import { Card, Flex, Typography, Skeleton } from 'antd';
import React from 'react';
import styled from 'styled-components';
import CountUp from 'react-countup';

const { Title } = Typography;

const Styled = styled(Card)`
  border-radius: 12px;
  .title {
    font-size: 20px;
    color: ${(props) => props.theme.colors.textBaseSecondary};
    margin: 0;
  }
  .count {
    font-size: 30px;
    margin: 0;
  }
`;

interface PropsInterface {
  loading?: boolean;
  icon?: string;
  title?: React.ReactNode;
  count?: number | string;
  onClick?: () => void;
}

const CountCard: React.FC<PropsInterface> = ({
  title,
  count,
  icon,
  onClick,
  loading = false,
  ...rest
}) => {
  return (
    <Styled hoverable={true} onClick={onClick} {...rest}>
      <Flex vertical gap={16}>
        <Flex gap={16} align="center">
          {icon && <img src={icon} alt="" className="icon" />}
          <Title className="title">
            {loading ? <Skeleton.Input active size="small" className="title" /> : title}
          </Title>
        </Flex>

        {loading ? (
          <Skeleton.Input active size="default" className="title" />
        ) : (
          <Title className="count">
            <CountUp end={count as number} separator="," />
          </Title>
        )}
      </Flex>
    </Styled>
  );
};

export default CountCard;
