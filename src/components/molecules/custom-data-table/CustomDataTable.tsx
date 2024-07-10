import { Empty, Space, TableProps } from 'antd';
import { get } from 'lodash';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import config from 'utils/config';
import { StyledCustomDataTable } from './CustomDataTable.styles';

export interface CustomDataTableProps extends TableProps {
  dataSource?: any;
}

const CustomDataTable: React.FC<CustomDataTableProps> = ({
  pagination = false,
  columns,
  dataSource,
  rowKey,
  size = 'large',
  loading = false,
  ...rest
}) => {
  const { t } = useTranslation();

  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [tableData, setTableData] = useState<any[]>([]);

  useEffect(() => {
    setTableData(dataSource);
  }, [loading]);

  const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange
  };

  const handleTableChange: TableProps['onChange'] = (pagination, filters, sorter) => {
    console.log(sorter);
    setSearchParams((params) => {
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
    });
  };

  return (
    <Space direction="vertical" size="large" style={{ width: '100%' }}>
      <>
        <StyledCustomDataTable
          locale={{
            emptyText: (
              <Empty description={t('No data', { ns: 'common' })} style={{ padding: '50px 0' }} />
            )
            // triggerDesc: t("Kamayish bo'yicha tartiblash uchun bosing", { ns: 'common' }),
            // triggerAsc: t("O'sish bo'yicha tartiblash uchun bosing", { ns: 'common' }),
            // cancelSort: t('Tartibni bekor qilish', { ns: 'common' })
          }}
          loading={loading}
          columns={columns}
          rowKey={rowKey}
          rowSelection={rowSelection}
          style={{ maxWidth: '100%' }}
          scroll={{ x: true }}
          dataSource={tableData}
          bordered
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
          size={size}
          onChange={handleTableChange}
          footer={() => <span>{`${selectedRowKeys.length} selected`}</span>}
          {...rest}
        />
      </>
    </Space>
  );
};

export default CustomDataTable;
