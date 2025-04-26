import { Card, Flex, Skeleton, Typography } from "antd";
import CountUp from "react-countup";
import styled from "styled-components";

const { Title } = Typography;

const StyledCountCard = styled(Card)`
  border-radius: 12px;
  background: ${(props) => props.theme.colors.backgroundSurfaceNeutral};
  .ant-card-body {
    padding: 16px;
  }
  .title {
    font-size: 14px;
    line-height: 20px;
    color: ${(props) => props.theme.colors.textBaseSecondary};
    margin: 0;
    font-weight: 500;
    letter-spacing: -0.07px;
  }
  .count {
    font-size: 20px;
    line-height: 28px;
    margin: 0;
    font-weight: 500;
    letter-spacing: -0.24px;
  }
  .remixicon {
    color: ${(props) => props.theme.colors.colorPrimary};
  }
`;

const StyledDot = styled.div<{ dotColor: string }>`
  width: 10px;
  height: 10px;
  background-color: ${(props) => props.dotColor};
  border-radius: 50%;
`;

interface CountCardPropsInterface {
  loading?: boolean;
  dotColor: string;
  icon?: any;
  title?: React.ReactNode;
  count?: number | string;
  onClick?: () => void;
}

const CountCard: React.FC<CountCardPropsInterface> = ({
  title,
  dotColor,
  count,
  icon,
  onClick,
  loading = false,
  ...rest
}) => {
  return (
    <StyledCountCard onClick={onClick} {...rest}>
      <Flex vertical gap={16}>
        <Flex align="center" justify="space-between">
          <Flex gap={10} align="center">
            <StyledDot dotColor={dotColor} />
            <Title className="title">
              {loading ? <Skeleton.Input active size="small" block className="title" /> : title}
            </Title>
          </Flex>
          {icon && icon}
        </Flex>
        {loading ? (
          <Skeleton.Input active size="default" className="title" />
        ) : (
          <Title className="count">
            <CountUp end={count as number} separator="," />
          </Title>
        )}
      </Flex>
    </StyledCountCard>
  );
};


export default CountCard;
