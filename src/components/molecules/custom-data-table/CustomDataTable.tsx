import { Empty, Flex, Space, TableProps } from 'antd';
import { get } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import config from 'utils/config';
import { StyledCustomDataTable } from './CustomDataTable.styles';

export interface CustomDataTableProps extends TableProps {
  dataSource?: any;
  footerElements?: React.ReactNode;
  setSelectedRowKeys?: (keys: React.Key[]) => void;
  selectedRowKeys?: React.Key[];
}

const CustomDataTable: React.FC<CustomDataTableProps> = ({
  pagination = false,
  columns,
  dataSource,
  rowKey,
  size = 'large',
  loading = false,
  footerElements,
  setSelectedRowKeys,
  selectedRowKeys,
  ...rest
}) => {
  const { t } = useTranslation();

  const [searchParams, setSearchParams] = useSearchParams();

  const [tableData, setTableData] = useState<any[]>([]);

  useEffect(() => {
    setTableData(dataSource);
  }, [loading, dataSource]);

  const handleTableChange: TableProps['onChange'] = (pagination, filters, sorter) => {
    setSearchParams(
      (params) => {
        params.set('page', String(get(pagination, 'current', '')));
        params.set('limit', String(get(pagination, 'pageSize', '')));

        if (sorter && (Array.isArray(sorter) || sorter.field)) {
          if (Array.isArray(sorter)) {
            const sortFields = sorter.filter((s) => s.order !== undefined).map((s) => s.field);
            const sortOrders = sorter
              .filter((s) => s.order !== undefined)
              .map((s) => (s.order === 'ascend' ? 'ASC' : 'DESC'));
            if (sortFields.length > 0 && sortOrders.length > 0) {
              params.set('sortfield', JSON.stringify(sortFields));
              params.set('sortorder', JSON.stringify(sortOrders));
            } else {
              params.delete('sortfield');
              params.delete('sortorder');
            }
          } else if (sorter.order !== undefined) {
            const sortField = [sorter.field];
            const sortOrder = [sorter.order === 'ascend' ? 'ASC' : 'DESC'];
            params.set('sortfield', JSON.stringify(sortField));
            params.set('sortorder', JSON.stringify(sortOrder));
          } else {
            params.delete('sortfield');
            params.delete('sortorder');
          }
        }
        return params;
      },
      { replace: true }
    );
  };

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys?.(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record: any) => ({
      disabled: record.isDisabled // `isDisabled` qiymatiga asoslanib checkboxni disabled qilamiz
    })
  };

  const columnsWithStyle = columns?.map((column) => ({
    ...column,
    ellipsis: column.ellipsis || false,
    onCell: () => ({
      style: {
        minWidth: '100px', // Min kenglik
        //maxWidth: '300px', // Max kenglik
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    })
  }));

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <>
        <StyledCustomDataTable
          locale={{
            emptyText: (
              <Empty description={t('No data', { ns: 'common' })} style={{ padding: '50px 0' }} />
            )
          }}
          loading={loading}
          columns={columnsWithStyle}
          rowKey={rowKey}
          style={{ maxWidth: '100%' }}
          scroll={
            pagination ? { x: 'max-content', y: footerElements ? '41vh' : '52vh' } : { x: true }
          }
          dataSource={tableData}
          bordered
          size={size}
          onChange={handleTableChange}
          pagination={
            pagination
              ? {
                  ...pagination,
                  defaultPageSize: config.DEFAULT_PAGE_SIZE,
                  showSizeChanger: true,
                  pageSizeOptions: ['5', '10', '50', '100'],
                  showTotal: (total, range) =>
                    t('{{a}}-{{b}} of {{total}} results', {
                      ns: 'common',
                      a: range[0],
                      b: range[1],
                      total
                    })
                }
              : false
          }
          rowSelection={footerElements ? rowSelection : undefined}
          {...(footerElements && {
            footer: () => (
              <Flex align="center" gap="large">
                <div>{`${selectedRowKeys?.length} selected`}</div>
                {footerElements}
              </Flex>
            )
          })}
          {...rest}
        />
      </>
    </Space>
  );
};

export default CustomDataTable;
