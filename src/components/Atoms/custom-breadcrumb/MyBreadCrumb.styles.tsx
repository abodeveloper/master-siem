import { Breadcrumb } from 'antd';
import styled from 'styled-components';

export const StyledBreadcrumb = styled(Breadcrumb)`
  ol {
    li {
      .ant-breadcrumb-link {
        color: var(--text-base-secondary, rgba(15, 19, 36, 0.6));
        text-align: center;

        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px;
        .anticon {
          margin-right: 4px;
          font-size: 14px;
        }
      }

      &:last-child .ant-breadcrumb-link {
        color: var(--text-base-primary, #14151a);
        text-align: center;

        font-size: 12px;
        font-style: normal;
        font-weight: 500;
        line-height: 16px;
      }
    }

    .ant-breadcrumb-separator {
      margin: 0 8px;
    }
  }
`;
