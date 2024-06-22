import type { GetProp, TableProps } from 'antd';
import { Space } from 'antd';
import React, { useEffect, useState } from 'react';
import { StyledCustomDataTable } from './CustomDataTable.styles';

type ColumnsType = TableProps['columns'];
type TablePaginationConfig = Exclude<GetProp<TableProps, 'pagination'>, boolean>;

interface TableParams {
  pagination?: TablePaginationConfig;
  sortField?: string;
  sortOrder?: string;
  filters?: Parameters<GetProp<TableProps, 'onChange'>>[1];
}

export interface CustomDataTableProps {
  data: any;
  columns: ColumnsType;
  size?: 'large' | 'middle' | 'small';
  loading?: boolean;
  rowKey?: string;
  onChange?: (value: string) => void;
}

const CustomDataTable: React.FC<CustomDataTableProps> = ({
  columns,
  data,
  rowKey,
  size = 'large',
  loading = false
}) => {
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [tableData, setTableData] = useState();

  useEffect(() => {
    setTableData(data);
  }, [loading]);

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  };

  const [tableParams, setTableParams] = useState<TableParams>({
    pagination: {
      defaultPageSize: 10,
      showSizeChanger: true,
      pageSizeOptions: ['5', '10', '50', '100']
    }
  });

  const handleTableChange: TableProps['onChange'] = (pagination, filters, sorter) => {
    setTableParams({ ...tableParams, pagination });
  };

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <>
        <StyledCustomDataTable
          columns={columns}
          className="bbbbbbbbbbb"
          rowKey={rowKey}
          rowSelection={rowSelection}
          style={{ maxWidth: '100%' }}
          scroll={{ x: true }}
          dataSource={tableData}
          pagination={{
            ...tableParams.pagination,
            showSizeChanger: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} items`
          }}
          loading={loading}
          size={size}
          onChange={handleTableChange}
          footer={() => <span>{`${selectedRowKeys.length} selected`}</span>}
        />
      </>
    </Space>
  );
};

export default CustomDataTable;
