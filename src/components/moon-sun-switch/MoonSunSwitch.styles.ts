// import { BORDER_RADIUS } from '@app/styles/themes/constants';
// import { Button } from 'components/common/buttons/Button/Button';
import styled, { css } from 'styled-components';
import { Button } from 'antd';

interface BtnProps {
  $isFirstActive: boolean;
}

export const Btn = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;

  &.ant-btn-icon-only.ant-btn-sm {
    height: 1.875rem;
    width: 1.875rem;
  }

  background: ${(props) => props.theme.background};
`;

export const ButtonGroup = styled.div<BtnProps>`
  display: inline-flex;
  padding: 0.325rem;
  column-gap: 0.325rem;

  border-radius: 5px;

  background-color: #efefef;

  & > ${Btn}:first-of-type {
    color: black;
  }

  & > ${Btn}:last-of-type {
    color: yellow;
  }

  ${(props) =>
    props.$isFirstActive
      ? css`
          & > ${Btn}:first-of-type {
            background: black;
            color: white;
          }
        `
      : css`
          & > ${Btn}:last-of-type {
            background: yellow;
            color: black;
          }
        `}

  &:not(:last-of-type) {
    margin-bottom: 0.625rem;
  }
`;
