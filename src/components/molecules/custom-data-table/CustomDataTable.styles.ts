import { Table } from 'antd';
import styled from 'styled-components';

export const StyledCustomDataTable = styled(Table)`
  .ant-table {
    border-radius: ${(props) => props.theme.radius.radiusmd};
    /* border: 1px solid ${(props) => props.theme.colors.borderActionNormal}; */
    .ant-table-thead {
      .ant-table-cell {
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
        letter-spacing: -0.07px;
      }
    }
    .ant-table-tbody {
      .ant-table-cell {
        font-size: 14px;
        font-style: normal;
        font-weight: 400;
        line-height: 20px;
        letter-spacing: -0.07px;
      }
    }

    .ant-table-footer {
      /* padding: 100px 0; */
      padding-top: 20px;
      padding-bottom: 20px;
    }
  }

  .ant-table-pagination {
    margin: 20px 0 !important;
  }
`;
