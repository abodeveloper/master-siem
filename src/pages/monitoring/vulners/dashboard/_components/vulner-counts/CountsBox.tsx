import { RiArrowDownLine, RiArrowUpLine, RiBarChartBoxFill } from '@remixicon/react';
import { Card, Flex, Skeleton, Typography } from 'antd';
import CustomReactEchart from 'components/atoms/custom-react-echart/CustomReactEchart';
import { get } from 'lodash';
import React from 'react';
import CountUp from 'react-countup';
import styled from 'styled-components';

const { Title } = Typography;

const Styled = styled(Card)`
  width: 100%;
  border-radius: 12px;
  .name {
    color: ${(props) => props.theme.colors.textBaseSecondary};
    margin: 0;
  }
  .name,
  .total,
  .cve-count {
    margin: 0;
  }
`;

interface CountsBoxProps {
  item: {
    percent?: number | string;
    total?: number | string;
    fixed?: number | string;
    added?: number | string;
  };
  name: string;
  color: string;
  loading?: boolean;
  onClick?: () => void;
}

const CountsBox: React.FC<CountsBoxProps> = ({
  item,
  name,
  color,
  loading = false,
  onClick,
  ...rest
}) => {
  const option = {
    tooltip: {
      formatter: '{a} <br/>{b} : {c}%'
    },
    series: [
      {
        name: name,
        type: 'gauge',
        color: color,
        progress: {
          show: true,
          width: 10
        },
        axisLine: {
          lineStyle: {
            width: 10
          }
        },
        axisTick: {
          show: false
        },
        splitLine: {
          length: 5,
          lineStyle: {
            width: 2,
            color: '#999'
          }
        },
        axisLabel: {
          distance: 15,
          color: '#999',
          fontSize: 9
        },
        anchor: {
          show: false,
          showAbove: false,
          size: 2,
          itemStyle: {
            borderWidth: 10
          }
        },
        title: {
          show: true
        },
        detail: {
          valueAnimation: true,
          fontSize: 16,
          formatter: '{value} %',
          offsetCenter: [0, '70%']
        },
        data: [
          {
            value: get(item, 'percent', 0),
            name: ''
          }
        ]
      }
    ]
  };

  return (
    <Styled hoverable={true} onClick={onClick} {...rest}>
      <Flex vertical gap={'20px'} justify="center">
        <Flex align="center" justify="space-between">
          <>
            <Flex align="center" justify="center">
              <RiArrowUpLine color="green" />
              <Title level={3} className="cve-count">
                <CountUp end={get(item, 'fixed', 0) as number} separator=" " />
              </Title>
            </Flex>

            <Flex align="center" justify="center">
              <RiArrowDownLine color="red" />
              <Title level={3} className="cve-count">
                <CountUp end={get(item, 'added', 0) as number} separator=" " />
              </Title>
            </Flex>
          </>
        </Flex>

        {loading ? (
          <Skeleton.Node active={true} style={{ width: '100%', height: '200px' }}>
            <RiBarChartBoxFill style={{ color: '#bfbfbf' }} size={40} />
          </Skeleton.Node>
        ) : (
          <CustomReactEchart option={option} style={{ height: '200px' }} />
        )}

        <Flex vertical gap={'15px'} align="center" justify="center">
          <Title level={3} className="name">
            {name}
          </Title>
          {loading ? (
            <Skeleton.Input active size="small" className="name" />
          ) : (
            <Title level={4} className="total">
              <CountUp end={get(item, 'total', 0) as number} separator=" " />
            </Title>
          )}
        </Flex>
      </Flex>
    </Styled>
  );
};

export default CountsBox;
