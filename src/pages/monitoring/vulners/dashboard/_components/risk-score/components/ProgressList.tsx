import { Flex, Progress, Typography } from 'antd';
import React from 'react';
import styled from 'styled-components';

const {Title, Text} = Typography;

interface Data {
  title: string;
  total: number;
  current: number;
  percent?: number;
  color?: string;
  onClick?: () => void;
}

const ProgressList: React.FC<{ data: Data[] }> = ({ data }) => {
  return (
    <Container>
      {data.map(({ title, total, name, current, percent, color, onClick }) => {
        const calculatedPercent = percent ?? Math.round((current / total) * 100);

        return (
          <Item key={title}>
            <Header>
              <ProgresTitle>{title}</ProgresTitle>
              <Flex gap={'10px'}>
                <Name>{`${name}`}</Name>
                <Value>({`${current}/${total}`})</Value>
              </Flex>
            </Header>
            <ProgressWrapper onClick={onClick} clickable={!!onClick}>
              <Progress percent={calculatedPercent} showInfo={false} strokeColor={color} />
            </ProgressWrapper>
          </Item>
        );
      })}
    </Container>
  );
};

export default ProgressList;

const Container = styled.div`
  width: 100%;
  height: 450px;
  max-height: 100%;
  overflow-x: auto;
`;

const Item = styled.div`
  &:not(:last-child) {
    margin-bottom: 10px;
  }
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
`;

const ProgresTitle = styled(Title)`
  font-size: 14px !important;
  font-style: normal;
  font-weight: 400;
  line-height: 20px !important;
  letter-spacing: -0.07px;
  color: ${(props) => props.theme.colors.textBasePrimary};
`;

const Name = styled(Text)`
  color: ${(props) => props.theme.colors.textBasePrimary};
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.07px;
`;

const Value = styled(Text)`
  color: ${(props) => props.theme.colors.textBaseSecondary};
  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: 20px;
  letter-spacing: -0.07px;
`;

const ProgressWrapper = styled.div<{ clickable: boolean }>`
  cursor: ${({ clickable }) => (clickable ? 'pointer' : 'default')};
`;
