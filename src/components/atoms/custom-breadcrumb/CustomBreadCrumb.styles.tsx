import { Breadcrumb } from 'antd';
import styled from 'styled-components';

export const StyledBreadcrumb = styled(Breadcrumb)`
  ol {
    li {
      display: flex;
      align-items: center;
      .ant-breadcrumb-link {
        color: ${(props) => props.theme.colors.textBaseSecondary};
        text-align: center;
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px;
        display: flex;
        align-items: center;
        svg {
          margin-right: 4px;
          width: 20px;
        }
        a {
          display: flex;
          align-items: center;
          padding: 12px 4px;
          color: ${(props) => props.theme.colors.textBaseSecondary};
          &:hover {
            background-color: ${(props) => props.theme.colors.backgroundOverlayHover};
          }
        }
      }
      &:last-child .ant-breadcrumb-link {
        color: ${(props) => props.theme.colors.textBasePrimary};
        text-align: center;
        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px;
      }
    }
    .ant-breadcrumb-separator {
      margin: 0 8px;
      color: ${(props) => props.theme.colors.textBaseSecondary};
    }
  }
`;
