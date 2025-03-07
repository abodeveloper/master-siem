import { Empty, Flex, Space, TableProps } from 'antd';
import { get } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import config from 'utils/config';
import { StyledCustomDataTable } from './CustomDataTable.styles';

export interface CustomDataTableProps extends TableProps {
  dataSource?: any;
  footerElements?: React.ReactNode;
  setSelectedRowKeys?: (keys: React.Key[]) => void;
  selectedRowKeys?: React.Key[];
  showNumbers?: boolean;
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
  showNumbers = true,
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

  const columnsWithIndex = useMemo(() => {
    const baseColumns = [];

    // Agar showNumbers true bo'lsa, # ustunini qo'shish
    if (showNumbers) {
      baseColumns.push({
        title: '#',
        key: 'index',
        render: (text: any, record: any, index: number) => {
          const currentPage = get(pagination, 'current', 1);
          const pageSize = get(pagination, 'pageSize', config.DEFAULT_PAGE_SIZE);
          return (currentPage - 1) * pageSize + index + 1;
        },
        align: 'center',
        width: 50,
        onCell: () => ({
          style: {
            minWidth: '60px', // Minimal kenglik
            maxWidth: '10px',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }
        })
      });
    }

    // Asosiy ustunlarni qo'shish
    return [...baseColumns, ...(columns || [])];
  }, [pagination, columns, showNumbers]); // showNumbers o'zgarganda qayta hisoblash

  const columnsWithStyle = useMemo(() => {
    return columnsWithIndex.map((column) => ({
      ...column,
      ellipsis: get(column, 'ellipsis', false),
      onCell:
        column.onCell ||
        (() => ({
          style: {
            minWidth: column.width ? column.width : '100px', // Boshqa ustunlar uchun minimal kenglik
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }
        }))
    }));
  }, [columnsWithIndex]);

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <>
        <StyledCustomDataTable
          locale={{
            emptyText: loading ? (
              <Empty
                description={t('Loading ...')}
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                style={{ padding: '50px 0' }}
              />
            ) : (
              <Empty description={t('No data')} style={{ padding: '50px 0' }} />
            )
          }}
          loading={loading}
          //@ts-ignore
          columns={columnsWithStyle}
          rowKey={rowKey}
          style={{ maxWidth: '100%' }}
          scroll={
            pagination
              ? {
                  x: 'max-content',
                  y: footerElements ? 'calc(100vh - 450px)' : 'calc(100vh - 380px)'
                }
              : { x: true }
          }
          dataSource={tableData}
          bordered
          sticky={true}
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
